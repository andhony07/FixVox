from fastapi import APIRouter, HTTPException
from typing import List
from datetime import datetime, timezone
from backend.app.database import get_db_connection
from backend.app.schemas import SearchHistoryCreate, SearchHistoryResponse

router = APIRouter(tags=["Search History"])


@router.get("/history", response_model=List[SearchHistoryResponse])
def get_search_history(limit: int = 50):
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("""
            SELECT id, query, language, detected_category, detected_symptoms, match_count, created_at
            FROM search_history
            ORDER BY id DESC
            LIMIT ?
        """, (limit,))
        rows = cursor.fetchall()
        conn.close()

        return [dict(row) for row in rows]
    except Exception as e:
        raise HTTPException(status_code=500, detail="Failed to retrieve search history")


@router.post("/history", response_model=SearchHistoryResponse, status_code=201)
def log_search_history(item: SearchHistoryCreate):
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        now_iso = datetime.now(timezone.utc).isoformat()
        cursor.execute("""
            INSERT INTO search_history (query, language, detected_category, detected_symptoms, match_count, created_at)
            VALUES (?, ?, ?, ?, ?, ?)
        """, (
            item.query.strip(),
            item.language,
            item.detected_category,
            item.detected_symptoms,
            item.match_count,
            now_iso
        ))
        new_id = cursor.lastrowid
        conn.commit()
        conn.close()

        return SearchHistoryResponse(
            id=new_id,
            query=item.query.strip(),
            language=item.language,
            detected_category=item.detected_category,
            detected_symptoms=item.detected_symptoms,
            match_count=item.match_count,
            created_at=now_iso
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail="Failed to record search history")
