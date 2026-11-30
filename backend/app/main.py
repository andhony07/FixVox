"""FixVox FastAPI application.

Run locally with:
    uvicorn app.main:app --reload --port 8000

The SQLite database and seed data are created automatically on startup.
"""

from __future__ import annotations

import logging
import os
from contextlib import asynccontextmanager

from fastapi import FastAPI, HTTPException, Query, status
from fastapi.middleware.cors import CORSMiddleware

from .db import init_db
from .models import count_repairs, create_repair, get_repair, list_repairs
from .schemas import (
    HealthResponse,
    RepairCreate,
    RepairOut,
    SearchResponse,
    SearchResult,
)
from .search import search_repairs
from .seed import seed_database

logger = logging.getLogger("fixvox")


@asynccontextmanager
async def lifespan(_: FastAPI):
    init_db()
    inserted = seed_database()
    if inserted:
        logger.info("Seeded %s repairs into the database", inserted)
    yield


app = FastAPI(
    title="FixVox API",
    description="Voice-powered local repair knowledge network.",
    version="1.0.0",
    lifespan=lifespan,
)


def _allowed_origins() -> list[str]:
    defaults = [
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:4173",
        "http://127.0.0.1:4173",
    ]
    configured = [
        origin.strip()
        for origin in os.getenv("FRONTEND_ORIGINS", "").split(",")
        if origin.strip()
    ]
    return list(dict.fromkeys(defaults + configured))


app.add_middleware(
    CORSMiddleware,
    allow_origins=_allowed_origins(),
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/", include_in_schema=False)
def root() -> dict[str, str]:
    return {"service": "FixVox", "docs": "/docs", "health": "/api/health"}


@app.get("/api/health", response_model=HealthResponse)
def health() -> HealthResponse:
    return HealthResponse(
        status="ok",
        service="FixVox",
        database="sqlite",
        repairs=count_repairs(),
    )


@app.get("/api/repairs", response_model=list[RepairOut])
def get_repairs(category: str | None = Query(default=None, max_length=60)) -> list[RepairOut]:
    repairs = list_repairs(category=category)
    return [RepairOut.model_validate(repair) for repair in repairs]


@app.get("/api/repairs/{repair_id}", response_model=RepairOut)
def get_single_repair(repair_id: int) -> RepairOut:
    repair = get_repair(repair_id)
    if repair is None:
        raise HTTPException(status_code=404, detail="Repair not found")
    return RepairOut.model_validate(repair)


@app.get("/api/search", response_model=SearchResponse)
def search(q: str = Query(..., min_length=1, max_length=200)) -> SearchResponse:
    query = q.strip()
    if not query:
        raise HTTPException(status_code=400, detail="Search query cannot be empty")

    ranked = search_repairs(query)
    results = [
        SearchResult(**RepairOut.model_validate(repair).model_dump(), score=score)
        for repair, score in ranked
    ]

    message = None
    if not results:
        message = (
            f'No repairs matched "{query}". '
            'Try a simpler phrase like "dripping faucet" or share your fix.'
        )

    return SearchResponse(query=query, results=results, message=message)


@app.post(
    "/api/repairs",
    response_model=RepairOut,
    status_code=status.HTTP_201_CREATED,
)
def add_repair(payload: RepairCreate) -> RepairOut:
    keywords = payload.problem_keywords or f"{payload.title}, {payload.category}"
    repair = create_repair(
        title=payload.title,
        category=payload.category,
        problem_keywords=keywords,
        steps=payload.steps,
        tools=payload.tools,
        safety_note=payload.safety_note,
        source="community",
    )
    return RepairOut.model_validate(repair)
