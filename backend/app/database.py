import os
import sqlite3
import json
from typing import List, Dict, Any, Optional
from datetime import datetime

DATABASE_PATH = os.getenv("DATABASE_PATH", os.path.join(os.path.dirname(os.path.dirname(__file__)), "data", "fixvox.db"))


def get_db_connection() -> sqlite3.Connection:
    os.makedirs(os.path.dirname(DATABASE_PATH), exist_ok=True)
    conn = sqlite3.connect(DATABASE_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    os.makedirs(os.path.dirname(DATABASE_PATH), exist_ok=True)
    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS repairs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            appliance_name TEXT NOT NULL,
            appliance_category TEXT NOT NULL,
            brand TEXT,
            reported_problem TEXT NOT NULL,
            symptoms TEXT NOT NULL,
            possible_diagnosis TEXT NOT NULL,
            repair_steps TEXT NOT NULL,
            required_tools TEXT NOT NULL,
            safety_warnings TEXT NOT NULL,
            technician_notes TEXT,
            language TEXT NOT NULL DEFAULT 'en-IN',
            contributor_name TEXT NOT NULL DEFAULT 'Anonymous Technician',
            record_source TEXT NOT NULL DEFAULT 'technician',
            created_at TEXT NOT NULL
        )
    """)

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS search_history (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            query TEXT NOT NULL,
            language TEXT NOT NULL DEFAULT 'en-IN',
            detected_category TEXT,
            detected_symptoms TEXT,
            match_count INTEGER NOT NULL DEFAULT 0,
            created_at TEXT NOT NULL
        )
    """)

    cursor.execute("CREATE INDEX IF NOT EXISTS idx_repairs_category ON repairs(appliance_category)")
    cursor.execute("CREATE INDEX IF NOT EXISTS idx_repairs_source ON repairs(record_source)")
    cursor.execute("CREATE INDEX IF NOT EXISTS idx_history_created ON search_history(created_at DESC)")

    conn.commit()
    conn.close()


def row_to_repair_dict(row: sqlite3.Row) -> Dict[str, Any]:
    data = dict(row)
    for field in ("symptoms", "repair_steps", "required_tools"):
        if isinstance(data.get(field), str):
            try:
                data[field] = json.loads(data[field])
            except (json.JSONDecodeError, TypeError):
                data[field] = [s.strip() for s in data[field].split(",") if s.strip()]
        elif data.get(field) is None:
            data[field] = []
    return data
