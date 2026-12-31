import os
import random
from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from google import genai
from knowledge_base import FRESHER_INTERVIEW_KB

load_dotenv()

app = FastAPI(title="Keystroke Studio RAG Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/rag-definition")
async def get_rag_definition(
    tech: str = Query("core-java"),
    exclude: str = Query("")
):
    items = FRESHER_INTERVIEW_KB.get(tech, FRESHER_INTERVIEW_KB["core-java"])
    excluded_set = {q.strip() for q in exclude.split("|") if q.strip()}
    candidates = [item for item in items if item["q"] not in excluded_set] or items
    retrieved = random.choice(candidates)

    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        return {
            "question": retrieved["q"],
            "definition": retrieved["context"],
            "source": "kb"
        }

    try:
        client = genai.Client(api_key=api_key)
        prompt = (
            f"You are a technical interviewer. Based on this fresher interview question and context:\n"
            f"Question: {retrieved['q']}\n"
            f"Context: {retrieved['context']}\n\n"
            f"Write ONE clear, concise, interview-ready definition sentence (15 to 25 words, plain text, no markdown)."
        )
        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=prompt,
        )
        generated = (response.text or "").strip()
        return {
            "question": retrieved["q"],
            "definition": generated or retrieved["context"],
            "source": "rag-gemini"
        }
    except Exception:
        return {
            "question": retrieved["q"],
            "definition": retrieved["context"],
            "source": "kb-fallback"
        }
