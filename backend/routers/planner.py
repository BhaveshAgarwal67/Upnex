from fastapi import APIRouter
from models.schemas import PlannerRequest, PlannerResponse
from services.openrouter import chat

router = APIRouter(prefix="/planner", tags=["Planner"])

SYSTEM_PROMPT = """You are a smart academic coach who creates detailed, realistic study plans.
Format your response as a clean Markdown day-wise table or schedule. Be specific about 
topics, time slots, and revision days. Include breaks and rest days."""


@router.post("/generate", response_model=PlannerResponse)
async def generate_plan(req: PlannerRequest):
    subjects_list = ", ".join(req.subjects)
    user_message = f"""
Create a {req.deadline_days}-day study plan for the following:
- Subjects: {subjects_list}
- Goal: {req.goal}
- Available study time: {req.hours_per_day} hours per day

Format it as a day-by-day Markdown schedule. Include:
- Morning/afternoon/evening slots
- Topic to cover each session
- Revision days at the end
- Practice test days
"""
    plan = await chat(SYSTEM_PROMPT, user_message)
    return PlannerResponse(plan=plan)
