from backend.app.nlp_parser import analyze_query, score_and_rank_repairs, generate_spoken_response


def test_category_detection():
    # Washing Machine
    r1 = analyze_query("My washing machine has an OE drain error")
    assert r1["detected_category"] == "Washing Machine"

    # Refrigerator
    r2 = analyze_query("Fridge is warm and compressor runs constantly")
    assert r2["detected_category"] == "Refrigerator"

    # Air conditioner
    r3 = analyze_query("Split AC indoor unit is dripping water")
    assert r3["detected_category"] == "Air Conditioner"

    # Microwave oven
    r4 = analyze_query("Microwave sparked with blue light on mica plate")
    assert r4["detected_category"] == "Microwave Oven"

    # Water purifier
    r5 = analyze_query("Kent RO water purifier pure water tank empty")
    assert r5["detected_category"] == "Water Purifier"

    # Electric fan
    r6 = analyze_query("Ceiling fan slow speed needs capacitor change")
    assert r6["detected_category"] == "Electric Fan"


def test_tamil_and_tanglish_detection():
    # Tamil script
    r1 = analyze_query("குளிர்சாதனப் பெட்டி குளிர்ச்சி இல்லை")
    assert r1["detected_category"] == "Refrigerator"
    assert "No cooling / warm temperature" in r1["detected_symptoms"]

    # Tanglish
    r2 = analyze_query("Washing machine thanni pogala")
    assert r2["detected_category"] == "Washing Machine"
    assert "Water draining failure" in r2["detected_symptoms"]


def test_symptom_detection():
    r = analyze_query("AC indoor unit is leaking and dripping water on the floor")
    assert "Water leakage / dripping" in r["detected_symptoms"]


def test_score_and_rank():
    repairs = [
        {
            "id": 1,
            "appliance_name": "Washing Machine",
            "appliance_category": "Washing Machine",
            "reported_problem": "Washing machine not draining water",
            "symptoms": ["water standing in drum"],
            "possible_diagnosis": "Clogged pump filter",
            "repair_steps": ["Clean filter"]
        },
        {
            "id": 2,
            "appliance_name": "Ceiling Fan",
            "appliance_category": "Electric Fan",
            "reported_problem": "Ceiling fan spins slowly",
            "symptoms": ["humming noise"],
            "possible_diagnosis": "Bad capacitor",
            "repair_steps": ["Replace capacitor"]
        }
    ]

    ranked = score_and_rank_repairs("My washing machine water is not draining", repairs)
    assert len(ranked) > 0
    assert ranked[0]["repair"]["id"] == 1
    assert ranked[0]["score"] > 50


def test_spoken_response_generation():
    top_results = [{
        "repair": {
            "appliance_name": "Front Load Washing Machine",
            "possible_diagnosis": "Clogged coin trap filter",
            "repair_steps": ["Disconnect power before unscrewing filter"]
        }
    }]
    spoken = generate_spoken_response("washing machine drain", {"detected_category": "Washing Machine"}, top_results)
    assert "Front Load Washing Machine" in spoken
    assert "Clogged coin trap filter" in spoken
    assert "Disconnect power" in spoken
