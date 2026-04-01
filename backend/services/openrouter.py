import httpx
import os
from dotenv import load_dotenv
from fastapi import HTTPException

load_dotenv()

OPENROUTER_API_KEY = os.getenv("OPENROUTER_API_KEY", "")
OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions"
MODEL = "mistralai/mistral-7b-instruct"  # Change to any preferred model on OpenRouter


async def chat(system_prompt: str, user_message: str) -> str:
    # Guard against missing API key
    if not OPENROUTER_API_KEY:
        raise HTTPException(status_code=500, detail="OPENROUTER_API_KEY is not set in .env")

    headers = {
        "Authorization": f"Bearer {OPENROUTER_API_KEY}",
        "Content-Type": "application/json",
        "HTTP-Referer": "https://upnex-ai.app",
        "X-Title": "Upnex AI",
    }
    payload = {
        "model": MODEL,
        "messages": [
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_message},
        ],
        "temperature": 0.7,
        "max_tokens": 1500,
    }
    async with httpx.AsyncClient(timeout=60) as client:
        response = await client.post(OPENROUTER_URL, json=payload, headers=headers)
        # Expose API error body instead of a raw exception
        if response.status_code != 200:
            raise HTTPException(
                status_code=502,
                detail=f"OpenRouter error {response.status_code}: {response.text}",
            )
        data = response.json()
        # Safe access — avoid KeyError if response shape is unexpected
        choices = data.get("choices")
        if not choices:
            raise HTTPException(
                status_code=502,
                detail=f"Unexpected response from OpenRouter: {data}",
            )
        return choices[0]["message"]["content"]
