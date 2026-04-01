# Upnex AI – Study Copilot & Career Guide

## Folder Structure

```
upnex-ai/
├── frontend/                     # React App
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── ChatBubble.jsx
│   │   │   └── Loader.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── ConceptSimplifier.jsx
│   │   │   ├── StudyPlanner.jsx
│   │   │   ├── PracticeTest.jsx
│   │   │   └── CareerGuide.jsx
│   │   ├── hooks/
│   │   │   └── useAPI.js
│   │   ├── utils/
│   │   │   └── api.js
│   │   ├── styles/
│   │   │   └── globals.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── backend/                      # FastAPI App
│   ├── routers/
│   │   ├── concept.py
│   │   ├── planner.py
│   │   ├── practice.py
│   │   └── career.py
│   ├── services/
│   │   └── openrouter.py
│   ├── models/
│   │   └── schemas.py
│   ├── main.py
│   └── requirements.txt
│
└── README.md
```

## Setup

### Backend
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

Set your OpenRouter API key in backend as env variable:
```
OPENROUTER_API_KEY=your_key_here
```
