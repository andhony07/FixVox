"""Pydantic schemas for request validation and API responses."""

from __future__ import annotations

from typing import Any

from pydantic import BaseModel, ConfigDict, Field, field_validator


class RepairCreate(BaseModel):
    """Payload for a community-contributed repair."""

    title: str = Field(..., min_length=3, max_length=120)
    category: str = Field(..., min_length=2, max_length=60)
    problem_keywords: str = Field(default="", max_length=400)
    steps: list[str] = Field(..., min_length=2, max_length=40)
    tools: list[str] = Field(default_factory=list, max_length=40)
    safety_note: str = Field(default="", max_length=800)

    @field_validator("title", "category", "problem_keywords", "safety_note", mode="before")
    @classmethod
    def _strip_text(cls, value: Any) -> Any:
        if value is None:
            return ""
        if not isinstance(value, str):
            raise ValueError("must be a string")
        return value.strip()

    @field_validator("steps", "tools", mode="before")
    @classmethod
    def _clean_string_list(cls, value: Any) -> Any:
        if value is None:
            return []
        if not isinstance(value, list):
            raise ValueError("must be a list of strings")
        cleaned: list[str] = []
        for item in value:
            if not isinstance(item, str):
                raise ValueError("each item must be a string")
            item = item.strip()
            if item:
                cleaned.append(item)
        return cleaned


class RepairOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    title: str
    category: str
    problem_keywords: str
    steps: list[str]
    tools: list[str]
    safety_note: str
    source: str
    created_at: str


class SearchResult(RepairOut):
    score: int


class SearchResponse(BaseModel):
    query: str
    results: list[SearchResult]
    message: str | None = None


class HealthResponse(BaseModel):
    status: str
    service: str
    database: str
    repairs: int
