"""FixVox FastAPI Application - Round 2 Production Implementation."""

from __future__ import annotations

import logging
import os
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.app.database import init_db
from backend.app.seed_data import seed_database
from backend.app.routes import health, stats, repairs, history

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
    description="Voice-Powered Local Repair Knowledge Network.",
    version="2.0.0",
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
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health.router, prefix="/api")
app.include_router(stats.router, prefix="/api")
app.include_router(repairs.router, prefix="/api")
app.include_router(history.router, prefix="/api")


@app.get("/", include_in_schema=False)
def root() -> dict[str, str]:
    return {
        "service": "FixVox",
        "tagline": "Every Fix Has a Voice.",
        "version": "2.0.0",
        "docs": "/docs",
        "health": "/api/health"
    }
