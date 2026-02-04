import httpx
from typing import List
from core.schemas import JobCreate
from core.supabase import get_supabase_client

async def fetch_greenhouse_jobs(board_token: str) -> List[JobCreate]:
    # Example: https://boards-api.greenhouse.io/v1/boards/{board_token}/jobs
    async with httpx.AsyncClient() as client:
        # This is a simplified example, real API might differ slightly
        url = f"https://boards-api.greenhouse.io/v1/boards/{board_token}/jobs?content=true"
        resp = await client.get(url)
        resp.raise_for_status()
        data = resp.json()
        
        jobs = []
        for item in data.get("jobs", []):
            jobs.append(JobCreate(
                source="greenhouse",
                company=board_token, # Approximation
                title=item.get("title"),
                city=item.get("location", {}).get("name"),
                remote_type="remote" if "remote" in item.get("location", {}).get("name", "").lower() else "onsite",
                description=item.get("content"),
                application_url=item.get("absolute_url")
            ))
        return jobs

async def fetch_lever_jobs(site_name: str) -> List[JobCreate]:
    # Example: https://api.lever.co/v0/postings/{site_name}
    async with httpx.AsyncClient() as client:
        url = f"https://api.lever.co/v0/postings/{site_name}"
        resp = await client.get(url)
        resp.raise_for_status()
        data = resp.json()
        
        jobs = []
        for item in data:
            jobs.append(JobCreate(
                source="lever",
                company=site_name,
                title=item.get("text"),
                city=item.get("categories", {}).get("location"),
                remote_type="remote" if "Remote" in item.get("categories", {}).get("commitment", "") else "onsite",
                description=item.get("descriptionPlain"),
                requirements=item.get("additionalPlain"),
                application_url=item.get("hostedUrl"),
                is_active=True
            ))
        return jobs

def save_jobs_to_db(jobs: List[JobCreate]):
    supabase = get_supabase_client()
    # Convert to dict and remove None to let DB defaults work if needed, though they are required in schema
    # Batch insert
    data = [job.model_dump(mode='json') for job in jobs]
    
    # In a real app we would check for duplicates based on application_url
    # For now, simplistic insert
    for job_data in data:
         # Check if exists
         existing = supabase.table("jobs").select("id").eq("application_url", job_data["application_url"]).execute()
         if not existing.data:
             supabase.table("jobs").insert(job_data).execute()
