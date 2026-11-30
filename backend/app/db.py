"""SQLite connection helpers for FixVox.

The database is a single local file so the app needs no external services.
It is created automatically on first startup at DATABASE_PATH (default:
./data/fixvox.db relative to the current working directory).
"""

from __future__ import annotations

import os
import sqlite3
from contextlib import contextmanager
from pathlib import Path
from typing import Iterator

DEFAULT_DATABASE_PATH = "./data/fixvox.db"

SCHEMA = """
CREATE TABLE IF NOT EXISTS repairs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    problem_keywords TEXT NOT NULL DEFAULT '',
    steps TEXT NOT NULL,
    tools TEXT NOT NULL DEFAULT '[]',
    safety_note TEXT NOT NULL DEFAULT '',
    source TEXT NOT NULL DEFAULT 'seed'
        CHECK (source IN ('seed', 'community')),
    created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_repairs_category ON repairs(category);
"""


def database_path() -> Path:
    """Return the configured database path as an absolute Path."""
    raw = os.getenv("DATABASE_PATH", DEFAULT_DATABASE_PATH)
    return Path(raw).expanduser().resolve()


def connect() -> sqlite3.Connection:
    """Open a new SQLite connection, creating parent directories as needed."""
    path = database_path()
    path.parent.mkdir(parents=True, exist_ok=True)
    connection = sqlite3.connect(path, timeout=10)
    connection.row_factory = sqlite3.Row
    connection.execute("PRAGMA foreign_keys = ON")
    return connection


@contextmanager
def get_connection() -> Iterator[sqlite3.Connection]:
    """Context manager that always closes the connection."""
    connection = connect()
    try:
        yield connection
    finally:
        connection.close()


def init_db() -> None:
    """Create the repairs table and indexes if they do not exist yet."""
    with get_connection() as connection:
        connection.executescript(SCHEMA)
        connection.commit()
