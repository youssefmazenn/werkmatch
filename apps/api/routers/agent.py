from fastapi import APIRouter, Depends, UploadFile, File, HTTPException
from core.deps import get_current_user
from services.cv import extract_text_from_pdf
from services.agent import extract_profile_from_text
from core.schemas import StudentProfileExtraction
from core.supabase import get_supabase_client

router = APIRouter(prefix="/agent", tags=["agent"])

@router.post("/extract-cv", response_model=StudentProfileExtraction)
async def extract_cv(
    file: UploadFile = File(...),
    user = Depends(get_current_user)
):
    if not file.filename.endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files are supported")
    
    # 1. Store CV in Supabase Storage (Optional but good practice)
    supabase = get_supabase_client()
    content = await file.read()
    
    # Reset cursor for text extraction
    await file.seek(0)
    
    # 2. Extract Text
    text = await extract_text_from_pdf(file)
    
    # 3. Analyze with Agent
    profile = await extract_profile_from_text(text)
    
    # 4. Save/Update Profile if user exists
    # We could do this automatically or let the frontend confirm the data first
    # For now, we just return the extraction
    
    return profile

@router.post("/chat/message")
async def chat_message(
    message: str,
    session_id: str,
    user = Depends(get_current_user)
):
    # MVP: Simple echo/process
    # Real implementation would manage history in DB + Context
    # For now, we can just extract parameters from the message as a demo
    
    response_text = "I received your message. (Streaming not fully implemented in MVP endpoint yet)"
    
    # We might extract new constraints from this message
    extraction = await extract_profile_from_text(message)
    
    return {
        "response": response_text,
        "extracted_update": extraction
    }
