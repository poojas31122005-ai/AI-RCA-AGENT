from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
import os

import google.generativeai as genai

from agents.log_agent import analyze_logs
from agents.rootcause_agent import find_root_cause
from agents.prediction_agent import predict_failure
from agents.healing_agent import self_heal
from agents.report_agent import generate_report

load_dotenv()

genai.configure(
    api_key=os.getenv("GEMINI_API_KEY")
)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# -----------------------------
# Request Models
# -----------------------------

class LogRequest(BaseModel):
    logs: str


class CopilotRequest(BaseModel):
    question: str


# -----------------------------
# Home Route
# -----------------------------

@app.get("/")
def home():
    return {
        "message": "AegisAI Running"
    }


# -----------------------------
# Incident Analysis
# -----------------------------

@app.post("/analyze")
def analyze(data: LogRequest):

    logs = data.logs

    ai_analysis = analyze_logs(logs)

    root_cause = find_root_cause(logs)

    prediction = predict_failure(95)

    healing = self_heal(root_cause)

    report = generate_report(
        root_cause,
        healing["action"]
    )

    return {
        "analysis": ai_analysis,
        "root_cause": root_cause,
        "prediction": prediction,
        "healing": healing,
        "report": report
    }


# -----------------------------
# AI Copilot Route
# -----------------------------

@app.post("/copilot")
def copilot(data: CopilotRequest):

    try:

        model = genai.GenerativeModel(
            "gemini-1.5-flash"
        )

        response = model.generate_content(
            data.question
        )

        return {
            "answer": response.text
        }

    except Exception as e:

        return {
            "answer": str(e)
        }