from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
from datetime import datetime
from uuid import UUID

class JobBase(BaseModel):
    source: str
    company: str
    title: str
    city: Optional[str] = None
    remote_type: Optional[str] = None # remote, hybrid, onsite
    hours_per_week: Optional[int] = None
    description: str
    requirements: Optional[str] = None
    application_url: str
    expires_at: Optional[datetime] = None
    is_active: bool = True

class JobCreate(JobBase):
    pass

class Job(JobBase):
    id: UUID
    created_at: datetime

    class Config:
        from_attributes = True

class AvailabilitySlot(BaseModel):
    day: str # Monday, Tuesday, etc.
    start: str # HH:MM
    end: str # HH:MM

class Constraints(BaseModel):
    remote: Optional[bool] = None
    city: Optional[str] = None
    radius_km: Optional[int] = None
    max_hours: Optional[int] = 20

class StudentProfileExtraction(BaseModel):
    availability: Optional[List[AvailabilitySlot]] = None
    constraints: Optional[Constraints] = None
    skills_have: List[str] = []
    skills_want: List[str] = []
    role_preferences: List[str] = []
    salary_range: Optional[str] = None

class JobRecommendation(Job):
    match_score: int
    match_reason: List[str] # Bullet points from AI

class IngestRequest(BaseModel):
    url: str
    source_type: str # greenhouse, lever
