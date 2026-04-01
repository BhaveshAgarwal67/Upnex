from pydantic import BaseModel
from typing import Optional, List


class ConceptRequest(BaseModel):
    topic: str
    mode: str = "basic"  # basic | detailed | exam-oriented


class ConceptResponse(BaseModel):
    explanation: str
    examples: List[str]
    summary: str


class PlannerRequest(BaseModel):
    subjects: List[str]
    deadline_days: int
    hours_per_day: float
    goal: Optional[str] = "exam preparation"


class PlannerResponse(BaseModel):
    plan: str  # Markdown formatted day-wise plan


class PracticeRequest(BaseModel):
    topic: str
    question_type: str = "mcq"  # mcq | short_answer
    num_questions: int = 5


class PracticeResponse(BaseModel):
    questions: str  # Markdown formatted questions


class EvaluateRequest(BaseModel):
    topic: str
    question: str
    answer: str


class EvaluateResponse(BaseModel):
    feedback: str
    score: int
    correct_answer: str


class CareerRequest(BaseModel):
    interests: List[str]
    skills: List[str]
    education_level: str
    preferred_work_style: Optional[str] = "flexible"


class CareerResponse(BaseModel):
    careers: str  # Markdown with career paths + roadmaps
