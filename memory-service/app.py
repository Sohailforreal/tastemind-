import os
from dotenv import load_dotenv
load_dotenv()

os.environ["LLM_API_KEY"] = os.getenv("LLM_API_KEY")
os.environ["LLM_PROVIDER"] = os.getenv("LLM_PROVIDER")
os.environ["LLM_MODEL"] = os.getenv("LLM_MODEL")
os.environ["EMBEDDING_PROVIDER"] = os.getenv("EMBEDDING_PROVIDER")
os.environ["EMBEDDING_MODEL"] = os.getenv("EMBEDDING_MODEL")

os.environ["ENABLE_BACKEND_ACCESS_CONTROL"] = "true"

import cognee
from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()

class RememberRequest(BaseModel):
    user_id: str
    fact: str

class RecallRequest(BaseModel):
    user_id: str
    query: str

@app.post("/remember")
async def remember(req: RememberRequest):
    result = await cognee.remember(
        req.fact,
        dataset_name=req.user_id
    )
    return {"status": "saved", "result": str(result)}

@app.post("/recall")
async def recall(req: RecallRequest):
    result = await cognee.recall(
        query_text=req.query,
        datasets=[req.user_id]
    )
    return {"result": str(result)}

@app.get("/")
def health():
    return {"status": "memory service running"}