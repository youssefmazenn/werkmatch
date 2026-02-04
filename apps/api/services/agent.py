from typing import List
from core.llm import generate_structured_data, generate_text
from core.schemas import StudentProfileExtraction, Job
import json

async def extract_profile_from_text(text: str) -> StudentProfileExtraction:
    prompt = f"""
    You are an expert recruiter assistant. Extract the following information from the student's text (CV or chat):
    - Availability (days, start time, end time)
    - Constraints (remote preference, city, max hours per week)
    - Skills match (skills they have vs skills they want to learn)
    - Role preferences
    
    Text:
    "{text[:10000]}"
    
    Return JSON matching this schema:
    {{
        "availability": [{{"day": "Monday", "start": "09:00", "end": "17:00"}}],
        "constraints": {{"remote": true, "city": "Berlin", "max_hours": 20}},
        "skills_have": ["Python", "FastAPI"],
        "skills_want": ["React", "AWS"],
        "role_preferences": ["Backend Developer"],
        "salary_range": "15-20 EUR/h"
    }}
    """
    response_text = await generate_text(prompt, model_name="gemini-1.5-flash")
    # Clean up markdown code blocks if present
    cleaned_text = response_text.replace("```json", "").replace("```", "").strip()
    try:
        data = json.loads(cleaned_text)
        return StudentProfileExtraction(**data)
    except Exception as e:
        print(f"Failed to parse extraction: {e}. Response: {response_text}")
        return StudentProfileExtraction()

async def explain_job_match(job: Job, profile_text: str) -> List[str]:
    prompt = f"""
    Explain why this job is a good match for the student based on their profile.
    
    Student Profile Summary:
    {profile_text}
    
    Job:
    Title: {job.title}
    Company: {job.company}
    Description: {job.description[:1000]}
    
    Provide 2-4 short bullet points explaining the match. Focus on skills, excessive commute avoidance, or learning opportunities.
    """
    response = await generate_text(prompt)
    # Simple splitting by newline or bullet
    lines = [line.strip().lstrip("- ").lstrip("* ") for line in response.split("\n") if line.strip()]
    return lines[:4]
