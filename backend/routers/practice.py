from fastapi import APIRouter
from models.schemas import PracticeRequest, PracticeResponse, EvaluateRequest, EvaluateResponse
from services.openrouter import chat
import json

router = APIRouter(prefix="/practice", tags=["Practice"])

GENERATE_SYSTEM = """You are an expert question setter. Create clear, well-structured 
practice questions in Markdown format. For MCQs include 4 options (A-D) and mark the 
correct answer at the end. For short answers, include an ideal answer below each question."""

EVALUATE_SYSTEM = """You are a strict but fair evaluator. Return valid JSON with keys:
"feedback" (string - detailed feedback), "score" (int 0-10), 
"correct_answer" (string - the ideal answer). Never include markdown code fences."""


@router.post("/generate", response_model=PracticeResponse)
async def generate_questions(req: PracticeRequest):
    user_message = f"""
Topic: {req.topic}
Question type: {req.question_type}
Number of questions: {req.num_questions}

Generate {req.num_questions} {req.question_type} questions on "{req.topic}".
"""
    questions = await chat(GENERATE_SYSTEM, user_message)
    return PracticeResponse(questions=questions)


@router.post("/evaluate", response_model=EvaluateResponse)
async def evaluate_answer(req: EvaluateRequest):
    user_message = f"""
Topic: {req.topic}
Question: {req.question}
Student's answer: {req.answer}

Evaluate this answer and return JSON only.
"""
    raw = await chat(EVALUATE_SYSTEM, user_message)
    try:
        data = json.loads(raw)
    except Exception:
        data = {
            "feedback": raw,
            "score": 5,
            "correct_answer": "Could not parse. Please retry.",
        }
    return EvaluateResponse(**data)
