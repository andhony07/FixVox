import json
from fastapi import APIRouter, HTTPException, Query
from typing import List, Optional
from datetime import datetime, timezone
from backend.app.database import get_db_connection, row_to_repair_dict
from backend.app.schemas import (
    RepairCreate, RepairResponse, SearchResponse, SearchResultItem
)
from backend.app.nlp_parser import (
    analyze_query, score_and_rank_repairs, generate_spoken_response
)

router = APIRouter(tags=["Repairs"])


@router.get("/repairs", response_model=List[RepairResponse])
def list_repairs(
    category: Optional[str] = None,
    source: Optional[str] = None,
    search: Optional[str] = None,
    limit: int = 100,
    offset: int = 0
):
    try:
        conn = get_db_connection()
        cursor = conn.cursor()

        query_sql = "SELECT * FROM repairs WHERE 1=1"
        params = []

        if category and category.lower() != "all":
            query_sql += " AND appliance_category = ?"
            params.append(category)

        if source and source.lower() != "all":
            query_sql += " AND record_source = ?"
            params.append(source)

        if search:
            query_sql += " AND (reported_problem LIKE ? OR possible_diagnosis LIKE ? OR appliance_name LIKE ?)"
            term = f"%{search.strip()}%"
            params.extend([term, term, term])

        query_sql += " ORDER BY id DESC LIMIT ? OFFSET ?"
        params.extend([limit, offset])

        cursor.execute(query_sql, params)
        rows = cursor.fetchall()
        conn.close()

        return [row_to_repair_dict(row) for row in rows]
    except Exception as e:
        raise HTTPException(status_code=500, detail="Failed to retrieve repairs")


@router.get("/repairs/search", response_model=SearchResponse)
def search_repairs(
    q: str = Query(..., min_length=1, max_length=500),
    language: str = Query("en-IN", pattern="^(en-IN|ta-IN|all)$")
):
    query_str = q.strip()
    if not query_str:
        raise HTTPException(status_code=400, detail="Search query cannot be empty")

    try:
        # Perform deterministic query analysis
        analysis = analyze_query(query_str)
        detected_category = analysis["detected_category"]
        detected_symptoms = analysis["detected_symptoms"]
        extracted_keywords = analysis["extracted_keywords"]

        # Fetch all records to score and rank
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM repairs")
        rows = cursor.fetchall()
        all_repairs = [row_to_repair_dict(row) for row in rows]

        # Score and rank
        ranked = score_and_rank_repairs(query_str, all_repairs)

        # Generate spoken response
        spoken_response = generate_spoken_response(query_str, analysis, ranked)

        # Log query to history
        now_iso = datetime.now(timezone.utc).isoformat()
        cursor.execute("""
            INSERT INTO search_history (query, language, detected_category, detected_symptoms, match_count, created_at)
            VALUES (?, ?, ?, ?, ?, ?)
        """, (
            query_str,
            language,
            detected_category,
            ", ".join(detected_symptoms) if detected_symptoms else None,
            len(ranked),
            now_iso
        ))
        conn.commit()
        conn.close()

        # Format results
        results = [
            SearchResultItem(
                repair=item["repair"],
                score=item["score"],
                match_reasons=item["match_reasons"]
            )
            for item in ranked[:10]  # top 10 relevant matches
        ]

        return SearchResponse(
            query=query_str,
            language=language,
            detected_category=detected_category,
            detected_symptoms=detected_symptoms,
            extracted_keywords=extracted_keywords,
            count=len(results),
            results=results,
            spoken_response=spoken_response
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail="Search execution failed")


@router.get("/repairs/{repair_id}", response_model=RepairResponse)
def get_repair(repair_id: int):
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM repairs WHERE id = ?", (repair_id,))
        row = cursor.fetchone()
        conn.close()

        if not row:
            raise HTTPException(status_code=404, detail=f"Repair record #{repair_id} not found")

        return row_to_repair_dict(row)
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail="Failed to fetch repair record")


@router.post("/repairs", response_model=RepairResponse, status_code=201)
def create_repair(repair_data: RepairCreate):
    # Enforce technician contribution standards
    if len(repair_data.repair_steps) == 0:
        raise HTTPException(status_code=400, detail="At least one step-by-step repair instruction is required.")
    
    if not repair_data.safety_warnings or len(repair_data.safety_warnings.strip()) < 10:
        raise HTTPException(status_code=400, detail="Explicit safety warnings (minimum 10 characters) are mandatory.")

    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        now_iso = datetime.now(timezone.utc).isoformat()

        # Mark source explicitly as technician for user contributions
        record_source = "technician"
        contributor = repair_data.contributor_name.strip() if repair_data.contributor_name else "Community Technician"

        cursor.execute("""
            INSERT INTO repairs (
                appliance_name, appliance_category, brand, reported_problem,
                symptoms, possible_diagnosis, repair_steps, required_tools,
                safety_warnings, technician_notes, language, contributor_name,
                record_source, created_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            repair_data.appliance_name.strip(),
            repair_data.appliance_category.strip(),
            repair_data.brand.strip() if repair_data.brand else None,
            repair_data.reported_problem.strip(),
            json.dumps(repair_data.symptoms),
            repair_data.possible_diagnosis.strip(),
            json.dumps(repair_data.repair_steps),
            json.dumps(repair_data.required_tools),
            repair_data.safety_warnings.strip(),
            repair_data.technician_notes.strip() if repair_data.technician_notes else None,
            repair_data.language,
            contributor,
            record_source,
            now_iso
        ))

        new_id = cursor.lastrowid
        conn.commit()

        cursor.execute("SELECT * FROM repairs WHERE id = ?", (new_id,))
        created_row = cursor.fetchone()
        conn.close()

        return row_to_repair_dict(created_row)
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail="Failed to store repair contribution")


@router.get("/contributions", response_model=List[RepairResponse])
def list_contributions(limit: int = 100, offset: int = 0):
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("""
            SELECT * FROM repairs
            WHERE record_source = 'technician'
            ORDER BY id DESC
            LIMIT ? OFFSET ?
        """, (limit, offset))
        rows = cursor.fetchall()
        conn.close()

        return [row_to_repair_dict(row) for row in rows]
    except Exception as e:
        raise HTTPException(status_code=500, detail="Failed to retrieve technician contributions")
