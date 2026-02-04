from fastapi import FastAPI
from dotenv import load_dotenv
import os

load_dotenv()

app = FastAPI(title="WerkMatch API", version="0.1.0")

from routers import ingestion, jobs, agent

app.include_router(ingestion.router)
app.include_router(jobs.router)
app.include_router(agent.router)

@app.get("/")
def read_root():
    return {"message": "Welcome to WerkMatch API"}

@app.get("/health")
def health_check():
    return {"status": "ok"}
