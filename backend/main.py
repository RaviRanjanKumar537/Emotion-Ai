import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
import google.generativeai as genai

load_dotenv()

app = FastAPI()

# Enable CORS for frontend interaction
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure Gemini
genai.configure(api_key=os.getenv("VITE_GEMINI_API_KEY"))
model = genai.GenerativeModel('gemini-1.5-flash')

class ChatRequest(BaseModel):
    message: str
    emotion_state: dict

@app.get("/")
async def root():
    return {"message": "EmotionAI Backend Active"}

@app.post("/api/chat")
async def chat_endpoint(request: ChatRequest):
    try:
        system_prompt = f"You are EmotionAI, an empathetic wellness assistant. User state: {request.emotion_state}"
        response = model.generate_content(f"{system_prompt}\n\nUser: {request.message}")
        return {"response": response.text}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)
