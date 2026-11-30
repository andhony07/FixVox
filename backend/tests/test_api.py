import os
import pytest
from fastapi.testclient import TestClient

# Set test database path before importing app
TEST_DB_PATH = os.path.join(os.path.dirname(__file__), "test_fixvox.db")
os.environ["DATABASE_PATH"] = TEST_DB_PATH

from backend.app.main import app
from backend.app.database import init_db
from backend.app.seed_data import seed_database


@pytest.fixture(scope="module", autouse=True)
def setup_test_db():
    if os.path.exists(TEST_DB_PATH):
        os.remove(TEST_DB_PATH)
    init_db()
    seed_database()
    yield
    if os.path.exists(TEST_DB_PATH):
        os.remove(TEST_DB_PATH)


@pytest.fixture
def client():
    with TestClient(app) as test_client:
        yield test_client


def test_health_check(client):
    response = client.get("/api/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "healthy"
    assert data["database"] == "healthy"
    assert data["version"] == "2.0.0"


def test_stats_endpoint(client):
    response = client.get("/api/stats")
    assert response.status_code == 200
    data = response.json()
    assert data["total_repairs"] >= 12
    assert data["sample_count"] >= 12
    assert "Washing Machine" in data["categories"]
    assert "Refrigerator" in data["categories"]
    assert "Air Conditioner" in data["categories"]


def test_list_repairs(client):
    response = client.get("/api/repairs")
    assert response.status_code == 200
    repairs = response.json()
    assert len(repairs) >= 12
    # Verify sample attribution
    sample_items = [r for r in repairs if r["record_source"] == "sample"]
    assert len(sample_items) >= 12
    assert "Demonstration Dataset" in sample_items[0]["contributor_name"]


def test_category_filter(client):
    response = client.get("/api/repairs?category=Washing Machine")
    assert response.status_code == 200
    repairs = response.json()
    assert len(repairs) >= 2
    for r in repairs:
        assert r["appliance_category"] == "Washing Machine"


def test_get_single_repair(client):
    response = client.get("/api/repairs/1")
    assert response.status_code == 200
    repair = response.json()
    assert repair["id"] == 1
    assert "safety_warnings" in repair
    assert len(repair["repair_steps"]) >= 1


def test_get_nonexistent_repair(client):
    response = client.get("/api/repairs/9999")
    assert response.status_code == 404
    assert "not found" in response.json()["detail"].lower()


def test_search_washing_machine_drain(client):
    # Example problem from specification
    query = "My washing machine is running, but water is not draining."
    response = client.get(f"/api/repairs/search?q={query}&language=en-IN")
    assert response.status_code == 200
    data = response.json()
    assert data["count"] > 0
    assert data["detected_category"] == "Washing Machine"
    assert len(data["detected_symptoms"]) > 0
    assert "spoken_response" in data
    assert len(data["spoken_response"]) > 10

    # Verify ranking and reasons
    top_result = data["results"][0]
    assert top_result["repair"]["appliance_category"] == "Washing Machine"
    assert any("drain" in r.lower() or "category" in r.lower() for r in top_result["match_reasons"])


def test_search_history_persistence(client):
    # Search history should have logged previous search
    response = client.get("/api/history")
    assert response.status_code == 200
    history = response.json()
    assert len(history) > 0
    latest = history[0]
    assert "water is not draining" in latest["query"]
    assert latest["match_count"] > 0


def test_technician_contribution_workflow(client):
    payload = {
        "appliance_name": "Inverter Microwave Oven",
        "appliance_category": "Microwave Oven",
        "brand": "Panasonic",
        "reported_problem": "Turntable motor grinding loudly while heating plate",
        "symptoms": ["Grinding friction sound from under glass tray", "Uneven rotation"],
        "possible_diagnosis": "Cracked turntable roller ring guide or defective synchronous drive motor",
        "repair_steps": [
            "Disconnect 230V mains plug completely.",
            "Remove glass tray and check plastic roller ring for missing wheels.",
            "If roller ring is intact, turn unit over, unclamp bottom access plate, and test synchronous motor for continuity.",
            "Replace 21V/220V synchronous turntable motor and reinstall bottom cover."
        ],
        "required_tools": ["Phillips screwdriver", "Multimeter"],
        "safety_warnings": "ELECTRICAL SAFETY: Disconnect mains power cord before servicing the drive motor.",
        "technician_notes": "Very frequent failure when overloaded with heavy cast-iron cookware.",
        "language": "en-IN",
        "contributor_name": "Ramesh Kumar (Certified Technician)",
        "record_source": "technician"
    }

    # Create contribution
    post_res = client.post("/api/repairs", json=payload)
    assert post_res.status_code == 201
    created = post_res.json()
    assert created["record_source"] == "technician"
    assert created["contributor_name"] == "Ramesh Kumar (Certified Technician)"
    created_id = created["id"]

    # Verify it appears in technician contributions
    contrib_res = client.get("/api/contributions")
    assert contrib_res.status_code == 200
    contribs = contrib_res.json()
    assert any(c["id"] == created_id for c in contribs)

    # Verify it appears in general search
    search_res = client.get("/api/repairs/search?q=microwave turntable grinding loudly")
    assert search_res.status_code == 200
    matches = search_res.json()["results"]
    assert any(m["repair"]["id"] == created_id for m in matches)


def test_contribution_validation(client):
    # Reject empty steps
    invalid_payload = {
        "appliance_name": "Split AC",
        "appliance_category": "Air Conditioner",
        "reported_problem": "No cooling",
        "possible_diagnosis": "Gas leak",
        "repair_steps": [],
        "safety_warnings": "Be careful",
        "language": "en-IN"
    }
    res = client.post("/api/repairs", json=invalid_payload)
    assert res.status_code == 422 or res.status_code == 400
