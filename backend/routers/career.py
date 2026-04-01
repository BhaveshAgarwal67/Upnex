from fastapi import APIRouter
from models.schemas import CareerRequest, CareerResponse
from services.openrouter import chat

router = APIRouter(prefix="/career", tags=["Career"])

SYSTEM_PROMPT = """You are an expert career counselor. Provide detailed, actionable 
career guidance formatted in clean Markdown. Be specific, realistic, and encouraging.
Include career names, why they suit the student, required skills, roadmap steps, and 
estimated timelines."""


@router.post("/recommend", response_model=CareerResponse)
async def recommend_careers(req: CareerRequest):
    interests = ", ".join(req.interests)
    skills = ", ".join(req.skills)
    user_message = f"""
Student Profile:
- Interests: {interests}
- Current skills: {skills}
- Education level: {req.education_level}
- Preferred work style: {req.preferred_work_style}

Recommend 3 suitable career paths. For each career include:
1. Why it suits this student
2. Required skills to develop
3. Step-by-step roadmap (with timeline)
4. Top resources to get started
"""
    careers = await chat(SYSTEM_PROMPT, user_message)
    return CareerResponse(careers=careers)
