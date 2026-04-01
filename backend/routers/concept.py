from fastapi import APIRouter
from models.schemas import ConceptRequest, ConceptResponse
from services.openrouter import chat
import json

router = APIRouter(prefix="/concept", tags=["Concept"])

SYSTEM_PROMPT = """You are an expert teacher who explains concepts in extremely clear, 
simple terms. Return your response as valid JSON with keys: 
"explanation" (string), "examples" (list of 2-3 strings), "summary" (one-line string).
Never include markdown code fences."""


@router.post("/explain", response_model=ConceptResponse)
async def explain_concept(req: ConceptRequest):
    mode_instructions = {
        "basic": "Explain like I'm 12 years old. Use simple words and analogies.",
        "detailed": "Explain in depth with technical accuracy, covering all key aspects.",
        "exam-oriented": "Explain focusing on key points students need to remember for exams.",
    }
    user_message = f"""
Topic: {req.topic}
Mode: {mode_instructions.get(req.mode, mode_instructions['basic'])}
Respond with a JSON object only.
"""
    raw = await chat(SYSTEM_PROMPT, user_message)
    try:
        data = json.loads(raw)
    except Exception:
        data = {
            "explanation": raw,
            "examples": [],
            "summary": "See explanation above.",
        }
    return ConceptResponse(**data)
