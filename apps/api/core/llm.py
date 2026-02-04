import google.generativeai as genai
import os
from typing import Optional, List, Any

# Configure Gemini
# Note: In production, API key should be loaded securely
GEMINI_API_KEY = os.environ.get("GEMINI_API_KEY")
if GEMINI_API_KEY:
    genai.configure(api_key=GEMINI_API_KEY)

def get_gemini_model(model_name: str = "gemini-1.5-flash"):
    return genai.GenerativeModel(model_name)

async def generate_text(prompt: str, model_name: str = "gemini-1.5-flash") -> str:
    model = get_gemini_model(model_name)
    response = await model.generate_content_async(prompt)
    return response.text

async def generate_structured_data(prompt: str, schema: Any, model_name: str = "gemini-1.5-pro") -> str:
    # Gemini supports JSON mode or response schema
    model = get_gemini_model(model_name)
    # Using simple prompt engineering for JSON in MVP
    response = await model.generate_content_async(f"{prompt}\n\nRespond strictly in valid JSON.")
    return response.text
