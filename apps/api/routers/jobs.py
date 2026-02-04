from fastapi import APIRouter, Depends, Query
from typing import List, Optional
from core.schemas import Job, JobRecommendation
from core.supabase import get_supabase_client
from core.deps import get_current_user
from services.agent import explain_job_match
import asyncio

router = APIRouter(prefix="/jobs", tags=["jobs"])

@router.get("/search", response_model=List[Job])
async def search_jobs(
    q: Optional[str] = None,
    city: Optional[str] = None,
    remote_type: Optional[str] = None,
    limit: int = 20,
    offset: int = 0
):
    supabase = get_supabase_client()
    query = supabase.table("jobs").select("*").eq("is_active", True)
    
    if city:
        query = query.ilike("city", f"%{city}%")
    if remote_type:
        query = query.eq("remote_type", remote_type)
    
    # Note: Full text search on 'q' would typically use a specialized function or indexed column
    # For MVP with standard Supabase client, we might rely on text search features enabled in Postgres
    # Here we do a simple ILIKE on title for MVP
    if q:
        query = query.ilike("title", f"%{q}%")
        
    query = query.range(offset, offset + limit - 1).order("created_at", desc=True)
    result = query.execute()
    return result.data

@router.get("/recommended", response_model=List[JobRecommendation])
async def get_recommended_jobs(
    user = Depends(get_current_user), # Requires auth
    limit: int = 10
):
    supabase = get_supabase_client()
    
    # 1. Fetch user profile
    profile_resp = supabase.table("profiles").select("*").eq("user_id", user.id).single().execute()
    profile = profile_resp.data
    
    if not profile:
        # Fallback to general search if no profile
        result = supabase.table("jobs").select("*").eq("is_active", True).limit(limit).execute()
        return result.data

    preferences = profile.get("preferences_json", {})
    # Example preferences: { "remote": true, "city": "Berlin", "max_hours": 20 }
    
    query = supabase.table("jobs").select("*").eq("is_active", True)
    
    # 2. Hard Constraints
    # Remote
    if preferences.get("remote"):
         query = query.eq("remote_type", "remote")
    
    # City (if not remote) -> simplistic radius (exact match for MVP)
    if not preferences.get("remote") and preferences.get("city"):
         query = query.ilike("city", f"%{preferences.get('city')}%")

    result = query.limit(50).execute()
    candidates = result.data
    
    # 3. Soft Scoring (Simple keyword overlap)
    # In a real app, this would use embeddings or Gemini to rank
    scored_candidates = []
    interests = preferences.get("interests", []) # List of strings e.g. ["python", "react"]
    
    for job in candidates:
        score = 0
        text = (job.get("description") or "").lower() + (job.get("title") or "").lower()
        for interest in interests:
            if interest.lower() in text:
                score += 1
        scored_candidates.append((score, job))
    
    # Sort by score desc, then recency
    scored_candidates.sort(key=lambda x: x[0], reverse=True)
    
    top_candidates = scored_candidates[:limit]
    
    # 4. Generate Explanations (Parallel)
    # In a real app, might want to cache this or compute async on background
    # For MVP we do it on demand 
    
    results = []
    
    async def process_candidate(score, job):
        # Create a summary profile string from prefs for the AI
        profile_summary = f"Interests: {interests}, City: {preferences.get('city')}" 
        explanation = await explain_job_match(Job.model_validate(job), profile_summary)
        return JobRecommendation(
            **job, 
            match_score=score,
            match_reason=explanation
        )

    tasks = [process_candidate(score, job) for score, job in top_candidates]
    if tasks:
        results = await asyncio.gather(*tasks)
    
    return results

@router.get("/{job_id}", response_model=Job)
async def get_job_detail(job_id: str):
    supabase = get_supabase_client()
    result = supabase.table("jobs").select("*").eq("id", job_id).single().execute()
    return result.data
