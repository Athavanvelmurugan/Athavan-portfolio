from contextlib import asynccontextmanager
import json
import re
from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse, StreamingResponse
from groq import Groq, RateLimitError

from app.config import get_settings
from app.db import create_pool, retrieve_chunks
from app.prompts import OFF_TOPIC_REPLY, build_messages, greeting_reply, is_greeting
from app.rate_limit import IPRateLimiter
from app.schemas import ChatRequest

settings = get_settings()
pool = create_pool(settings.database_url)
rate_limiter = IPRateLimiter(
    per_minute=settings.rate_limit_per_minute,
    per_day=settings.rate_limit_per_day,
)
groq_client = Groq(api_key=settings.groq_api_key, timeout=30.0)


@asynccontextmanager
async def lifespan(_: FastAPI):
    global pool
    if pool.closed:
        pool = create_pool(settings.database_url)
    pool.open()
    try:
        yield
    finally:
        pool.close()


app = FastAPI(
    title="Athavan Portfolio RAG Chatbot API",
    version="1.0.0",
    lifespan=lifespan,
)

_has_local_origin = any("localhost" in o or "127.0.0.1" in o for o in settings.cors_origins)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_origin_regex=r"^http://(localhost|127\.0\.0\.1):\d+$" if _has_local_origin else None,
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type"],
)


@app.middleware("http")
async def limit_request_size(request: Request, call_next):
    content_length = request.headers.get("content-length")
    if content_length and content_length.isdigit() and int(content_length) > 8192:
        return JSONResponse(
            status_code=413,
            content={"detail": "Request payload too large."},
        )
    return await call_next(request)


def _sse_event(payload: dict) -> str:
    return f"data: {json.dumps(payload)}\n\n"


def _single_message_stream(text: str):
    yield _sse_event({"type": "delta", "content": text})
    yield _sse_event({"type": "done"})


def _build_retrieval_query(req: ChatRequest) -> str:
    """Combine short follow-up questions with the last user turn for better retrieval."""
    if len(req.message.split()) <= 6 and req.history:
        last_user_turns = [m.content for m in req.history if m.role == "user"]
        if last_user_turns:
            return f"{last_user_turns[-1]} {req.message}"
    return req.message


def _get_client_ip(request: Request) -> str:
    forwarded = request.headers.get("x-forwarded-for")
    if forwarded:
        return forwarded.split(",")[0].strip()
    return request.client.host if request.client else "unknown"


@app.get("/health")
def health_check():
    """Lightweight health check and DB warm-up endpoint."""
    try:
        with pool.connection() as conn:
            with conn.cursor() as cur:
                cur.execute("SELECT 1")
                cur.fetchone()
        return {"status": "ok", "database": "connected"}
    except Exception:
        return JSONResponse(status_code=503, content={"status": "degraded", "database": "unavailable"})


@app.post("/api/chat")
def chat_endpoint(req: ChatRequest, request: Request):
    """Stream a grounded RAG answer for Athavan's portfolio."""
    client_ip = _get_client_ip(request)
    allowed, rate_error = rate_limiter.check_and_increment(client_ip)
    if not allowed:
        raise HTTPException(status_code=429, detail=rate_error)

    if is_greeting(req.message):
        return StreamingResponse(
            _single_message_stream(greeting_reply(settings.bot_name)),
            media_type="text/event-stream",
            headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"},
        )

    retrieval_query = _build_retrieval_query(req)
    chunks = retrieve_chunks(pool, retrieval_query, limit=settings.max_context_chunks)

    # Short-circuit off-topic questions without spending Groq tokens
    if not chunks:
        return StreamingResponse(
            _single_message_stream(OFF_TOPIC_REPLY),
            media_type="text/event-stream",
            headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"},
        )

    messages = build_messages(
        bot_name=settings.bot_name,
        question=req.message,
        chunks=chunks,
        history=req.history[-settings.max_history_turns :],
    )

    def event_generator():
        in_think_block = False
        buffer = ""
        try:
            stream = groq_client.chat.completions.create(
                model=settings.groq_model,
                messages=messages,
                temperature=0.3,
                max_tokens=550,
                stream=True,
            )
            for chunk in stream:
                delta = chunk.choices[0].delta.content if chunk.choices else None
                if not delta:
                    continue

                # Strip <think>...</think> if a DeepSeek reasoning model is configured
                buffer += delta
                while buffer:
                    if in_think_block:
                        end_idx = buffer.find("</think>")
                        if end_idx == -1:
                            buffer = ""
                            break
                        buffer = buffer[end_idx + len("</think>") :]
                        in_think_block = False
                    else:
                        start_idx = buffer.find("<think>")
                        if start_idx == -1:
                            # Keep a tiny tail in case "<think>" is split across chunks
                            safe_len = max(0, len(buffer) - 7)
                            if safe_len > 0:
                                yield _sse_event({"type": "delta", "content": buffer[:safe_len]})
                                buffer = buffer[safe_len:]
                            break
                        if start_idx > 0:
                            yield _sse_event({"type": "delta", "content": buffer[:start_idx]})
                        buffer = buffer[start_idx + len("<think>") :]
                        in_think_block = True

            if buffer and not in_think_block:
                cleaned_tail = re.sub(r"</?think>", "", buffer)
                if cleaned_tail:
                    yield _sse_event({"type": "delta", "content": cleaned_tail})

            yield _sse_event({"type": "done"})
        except RateLimitError:
            yield _sse_event(
                {
                    "type": "error",
                    "message": "The AI service is currently busy. Please try again in a few seconds.",
                }
            )
        except Exception:
            yield _sse_event(
                {
                    "type": "error",
                    "message": "Unable to generate a response right now. Please try again.",
                }
            )

    return StreamingResponse(
        event_generator(),
        media_type="text/event-stream",
        headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"},
    )

