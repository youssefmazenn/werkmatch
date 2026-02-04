from fastapi import APIRouter, HTTPException, BackgroundTasks
from core.schemas import IngestRequest
from services.ingestion import fetch_greenhouse_jobs, fetch_lever_jobs, save_jobs_to_db

router = APIRouter(prefix="/admin/ingest", tags=["ingestion"])

async def run_ingestion(source_type: str, url_token: str):
    try:
        if source_type == "greenhouse":
            jobs = await fetch_greenhouse_jobs(url_token)
        elif source_type == "lever":
            jobs = await fetch_lever_jobs(url_token)
        else:
            return
        
        save_jobs_to_db(jobs)
    except Exception as e:
        print(f"Ingestion failed: {e}")

@router.post("/")
async def trigger_ingestion(request: IngestRequest, background_tasks: BackgroundTasks):
    if request.source_type not in ["greenhouse", "lever"]:
        raise HTTPException(status_code=400, detail="Invalid source type")
    
    background_tasks.add_task(run_ingestion, request.source_type, request.url)
    return {"status": "Ingestion started", "source": request.source_type}
