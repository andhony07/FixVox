"""Repair model and small SQLite data-access layer."""

from __future__ import annotations

import json
import sqlite3
from dataclasses import dataclass
from datetime import datetime, timezone
from typing import Any

from .db import get_connection


@dataclass(slots=True)
class Repair:
    id: int
    title: str
    category: str
    problem_keywords: str
    steps: list[str]
    tools: list[str]
    safety_note: str
    source: str
    created_at: str

    @classmethod
    def from_row(cls, row: sqlite3.Row) -> "Repair":
        return cls(
            id=row["id"],
            title=row["title"],
            category=row["category"],
            problem_keywords=row["problem_keywords"],
            steps=json.loads(row["steps"] or "[]"),
            tools=json.loads(row["tools"] or "[]"),
            safety_note=row["safety_note"],
            source=row["source"],
            created_at=row["created_at"],
        )


def _utc_now() -> str:
    return datetime.now(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z")


def list_repairs(category: str | None = None) -> list[Repair]:
    """Return all repairs, optionally filtered by category (case-insensitive)."""
    query = "SELECT * FROM repairs"
    params: list[Any] = []
    if category:
        query += " WHERE LOWER(category) = LOWER(?)"
        params.append(category.strip())
    query += " ORDER BY title COLLATE NOCASE ASC"

    with get_connection() as connection:
        rows = connection.execute(query, params).fetchall()
    return [Repair.from_row(row) for row in rows]


def get_repair(repair_id: int) -> Repair | None:
    with get_connection() as connection:
        row = connection.execute(
            "SELECT * FROM repairs WHERE id = ?", (repair_id,)
        ).fetchone()
    return Repair.from_row(row) if row else None


def create_repair(
    *,
    title: str,
    category: str,
    problem_keywords: str,
    steps: list[str],
    tools: list[str],
    safety_note: str,
    source: str = "community",
) -> Repair:
    """Insert a repair and return the stored row."""
    with get_connection() as connection:
        cursor = connection.execute(
            """
            INSERT INTO repairs
                (title, category, problem_keywords, steps, tools, safety_note, source, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                title,
                category,
                problem_keywords,
                json.dumps(steps),
                json.dumps(tools),
                safety_note,
                source,
                _utc_now(),
            ),
        )
        connection.commit()
        repair_id = int(cursor.lastrowid)

    repair = get_repair(repair_id)
    if repair is None:  # pragma: no cover - defensive guard
        raise RuntimeError("Repair was inserted but could not be read back")
    return repair


def count_repairs() -> int:
    with get_connection() as connection:
        row = connection.execute("SELECT COUNT(*) AS total FROM repairs").fetchone()
    return int(row["total"])
