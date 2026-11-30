from fastapi import APIRouter, HTTPException
from backend.app.database import get_db_connection
from backend.app.schemas import StatsResponse

router = APIRouter(tags=["Stats"])


@router.get("/stats", response_model=StatsResponse)
def get_stats():
    try:
        conn = get_db_connection()
        cursor = conn.cursor()

        # Total repairs
        cursor.execute("SELECT COUNT(*) FROM repairs")
        total_repairs = cursor.fetchone()[0]

        # Sample repairs
        cursor.execute("SELECT COUNT(*) FROM repairs WHERE record_source = 'sample'")
        sample_count = cursor.fetchone()[0]

        # Technician repairs
        cursor.execute("SELECT COUNT(*) FROM repairs WHERE record_source = 'technician'")
        technician_count = cursor.fetchone()[0]

        # Total searches
        cursor.execute("SELECT COUNT(*) FROM search_history")
        total_searches = cursor.fetchone()[0]

        # Categories
        cursor.execute("SELECT appliance_category, COUNT(*) FROM repairs GROUP BY appliance_category")
        categories = {row[0]: row[1] for row in cursor.fetchall()}

        conn.close()

        return StatsResponse(
            total_repairs=total_repairs,
            sample_count=sample_count,
            technician_count=technician_count,
            total_searches=total_searches,
            categories=categories
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail="Failed to retrieve system statistics")
