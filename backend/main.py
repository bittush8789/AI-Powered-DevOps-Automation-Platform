from fastapi import FastAPI, HTTPException, WebSocket
from pydantic import BaseModel
import google.generativeai as genai
import os
from typing import List

app = FastAPI(title="AI-Powered DevOps Automation API")

# Configure Gemini
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))
model = genai.GenerativeModel('gemini-1.5-flash')

class PipelineRequest(BaseModel):
    project_type: str
    requirements: str

class LogAnalysisRequest(BaseModel):
    logs: str

@app.get("/health")
async def health_check():
    return {"status": "healthy", "engine": "Gemini 1.5 Flash"}

@app.post("/api/generate-pipeline")
async def api_generate_pipeline(req: PipelineRequest):
    prompt = f"Generate a CI/CD pipeline for a {req.project_type} project with requirements: {req.requirements}. Return only YAML."
    response = model.generate_content(prompt)
    return {"yaml": response.text}

@app.post("/api/analyze-logs")
async def api_analyze_logs(req: LogAnalysisRequest):
    prompt = f"Analyze these logs for anomalies and provide RCA: \n\n{req.logs}"
    response = model.generate_content(prompt)
    return {"analysis": response.text}

@app.websocket("/ws/logs")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    while True:
        data = await websocket.receive_text()
        # Mock real-time log processing
        await websocket.send_text(f"Processed: {data}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
