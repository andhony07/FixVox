"""Pydantic schemas for request validation and API responses in FixVox v2.0."""

from __future__ import annotations

from typing import Any, Optional, List, Dict
from pydantic import BaseModel, ConfigDict, Field


class RepairCreate(BaseModel):
    appliance_name: str = Field(..., min_length=2, max_length=120)
    appliance_category: str = Field(..., min_length=2, max_length=60)
    brand: Optional[str] = Field(default=None, max_length=60)
    reported_problem: str = Field(..., min_length=3, max_length=1000)
    symptoms: List[str] = Field(default_factory=list)
    possible_diagnosis: str = Field(..., min_length=3, max_length=1000)
    repair_steps: List[str] = Field(..., min_length=1)
    required_tools: List[str] = Field(default_factory=list)
    safety_warnings: str = Field(..., min_length=3, max_length=1000)
    technician_notes: Optional[str] = Field(default=None, max_length=1000)
    language: str = Field(default="en-IN")
    contributor_name: str = Field(default="Anonymous Technician", max_length=120)
    record_source: str = Field(default="technician", max_length=30)


class RepairResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    appliance_name: str
    appliance_category: str
    brand: Optional[str] = None
    reported_problem: str
    symptoms: List[str] = []
    possible_diagnosis: str
    repair_steps: List[str] = []
    required_tools: List[str] = []
    safety_warnings: str
    technician_notes: Optional[str] = None
    language: str = "en-IN"
    contributor_name: str
    record_source: str
    created_at: str


class SearchResultItem(BaseModel):
    repair: RepairResponse
    score: int
    match_reasons: List[str] = []


class SearchResponse(BaseModel):
    query: str
    language: str
    detected_category: Optional[str] = None
    detected_symptoms: List[str] = []
    extracted_keywords: List[str] = []
    results: List[SearchResultItem] = []
    count: int = 0
    spoken_response: Optional[str] = None


class SearchHistoryCreate(BaseModel):
    query: str
    language: str = "en-IN"
    detected_category: Optional[str] = None
    detected_symptoms: Optional[str] = None
    match_count: int = 0


class SearchHistoryResponse(BaseModel):
    id: int
    query: str
    language: str
    detected_category: Optional[str] = None
    detected_symptoms: Optional[str] = None
    match_count: int
    created_at: str


class StatsResponse(BaseModel):
    total_repairs: int
    sample_count: int
    technician_count: int
    total_searches: int
    categories: Dict[str, int]


class HealthResponse(BaseModel):
    status: str
    database: str
    timestamp: str
    version: str = "2.0.0"
