from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import concept, planner, practice, career

app = FastAPI(
    title="Upnex AI API",
    description="Study Copilot & Career Guide Backend",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(concept.router)
app.include_router(planner.router)
app.include_router(practice.router)
app.include_router(career.router)


@app.get("/")
def root():
    return {"message": "Upnex AI is running 🚀"}


@app.get("/health")
def health():
    return {"status": "ok"}
