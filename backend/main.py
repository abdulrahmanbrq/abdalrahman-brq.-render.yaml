"""مكتبة العلم والإيمان - AL-ILM WA AL-IMAN | Backend (FastAPI)
المطور: Abdulrahman Jamil Brq"""
import os, re, json, copy, sqlite3, asyncio
from pathlib import Path
from typing import Optional
import httpx
from fastapi import FastAPI, HTTPException, Header, Query
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

ROOT = Path(__file__).resolve().parent.parent
DATA = Path(os.getenv("DATA_DIR", ROOT / "data")); DATA.mkdir(parents=True, exist_ok=True)
DB = DATA / "library.db"
UA = {"User-Agent": "AlIlmWaAlIman/1.0 (digital library)"}
app = FastAPI(title="Al-Ilm wa Al-Iman Library")


def db():
    c = sqlite3.connect(DB); c.row_factory = sqlite3.Row
    c.execute("create table if not exists videos(id integer primary key, title text, url text, created text default current_timestamp)")
    return c


# ---------- config ----------
@app.get("/api/config")
def config():
    wa = os.getenv("WHATSAPP_NUMBER", "967776044873")
    return {
        "developer": {"name": "Abdulrahman Jamil Brq", "degree": "B.Sc. Artificial Intelligence & Data Science",
                      "phones": ["776044873", "711621717"]},
        "social": {
            "instagram": os.getenv("INSTAGRAM_URL", "https://www.instagram.com/abdulrahmanbrq.776044873"),
            "facebook": os.getenv("FACEBOOK_URL", "https://www.facebook.com/abdulrahmanbrq.776044873"),
            "whatsapp": f"https://wa.me/{wa}",
            "youtube": os.getenv("YOUTUBE_URL", "https://youtube.com/@abdulrahmanbrq"),
        },
        "ai_enabled": provider() is not None, "provider": provider(),
    }


# ---------- search across open sources ----------
async def s_openlibrary(c, q, n):
    r = await c.get("https://openlibrary.org/search.json", params={
        "q": q, "limit": n, "fields": "key,title,author_name,first_publish_year,cover_i,ia"})
    out = []
    for d in r.json().get("docs", []):
        ia = (d.get("ia") or [None])[0]
        out.append({"id": "ol:" + d["key"], "title": d.get("title"), "authors": d.get("author_name", [])[:3],
                    "year": d.get("first_publish_year"),
                    "cover": f"https://covers.openlibrary.org/b/id/{d['cover_i']}-M.jpg" if d.get("cover_i") else None,
                    "source": "Open Library", "link": "https://openlibrary.org" + d["key"],
                    "embed": f"https://archive.org/embed/{ia}" if ia else None})
    return out


async def s_gutenberg(c, q, n):
    r = await c.get("https://gutendex.com/books", params={"search": q})
    out = []
    for d in r.json().get("results", [])[:n]:
        f = d.get("formats", {})
        txt = next((v for k, v in f.items() if k.startswith("text/plain")), None)
        out.append({"id": f"pg:{d['id']}", "title": d["title"], "authors": [a["name"] for a in d.get("authors", [])][:3],
                    "year": None, "cover": f.get("image/jpeg"), "source": "Project Gutenberg",
                    "link": f"https://www.gutenberg.org/ebooks/{d['id']}", "text_url": txt,
                    "epub": f.get("application/epub+zip")})
    return out


async def s_archive(c, q, n):
    r = await c.get("https://archive.org/advancedsearch.php", params={
        "q": f"({q}) AND mediatype:texts", "fl[]": ["identifier", "title", "creator", "year"], "rows": n, "output": "json"})
    out = []
    for d in r.json().get("response", {}).get("docs", []):
        cr = d.get("creator"); cr = [cr] if isinstance(cr, str) else (cr or [])
        out.append({"id": "ia:" + d["identifier"], "title": d.get("title"), "authors": cr[:3], "year": d.get("year"),
                    "cover": f"https://archive.org/services/img/{d['identifier']}", "source": "Internet Archive",
                    "link": f"https://archive.org/details/{d['identifier']}",
                    "embed": f"https://archive.org/embed/{d['identifier']}"})
    return out


async def search_books(q: str, n: int = 8):
    async with httpx.AsyncClient(timeout=15, headers=UA, follow_redirects=True) as c:
        res = await asyncio.gather(s_openlibrary(c, q, n), s_gutenberg(c, q, n), s_archive(c, q, n), return_exceptions=True)
    return [x for r in res if isinstance(r, list) for x in r]


@app.get("/api/search")
async def api_search(q: str = Query(..., min_length=1), n: int = 8):
    return {"query": q, "results": await search_books(q, min(n, 20))}


@app.get("/api/text")
async def api_text(url: str, start: int = 0, size: int = 30000):
    if not re.match(r"^https://(www\.)?gutenberg\.org/", url):
        raise HTTPException(400, "Only Project Gutenberg texts can be loaded here")
    async with httpx.AsyncClient(timeout=30, headers=UA, follow_redirects=True) as c:
        r = await c.get(url)
    t = r.content.decode("utf-8", "ignore")
    return {"total": len(t), "start": start, "text": t[start:start + size]}


# ---------- videos ----------
class Video(BaseModel):
    title: str
    url: str


def admin(tok: Optional[str]):
    if not tok or tok != os.getenv("ADMIN_TOKEN", "change-me-long-random"):
        raise HTTPException(401, "Bad admin token")


@app.get("/api/videos")
def videos():
    with db() as c:
        return [dict(r) for r in c.execute("select * from videos order by id desc")]


@app.post("/api/videos")
def add_video(v: Video, x_admin_token: Optional[str] = Header(None)):
    admin(x_admin_token)
    with db() as c:
        c.execute("insert into videos(title,url) values(?,?)", (v.title, v.url))
    return {"ok": True}


@app.delete("/api/videos/{vid}")
def del_video(vid: int, x_admin_token: Optional[str] = Header(None)):
    admin(x_admin_token)
    with db() as c:
        c.execute("delete from videos where id=?", (vid,))
    return {"ok": True}


# ---------- multimodal AI assistant (Anthropic / OpenAI / Gemini) ----------
SYSTEM = """You are the scholarly reading assistant of "مكتبة العلم والإيمان" (Al-Ilm wa Al-Iman digital library).
Reply in the user's language (Arabic, English, Chinese, French, etc.). Explain books clearly: summaries, chapter explanations,
key ideas, vocabulary, historical context, quizzes. Use the search_books tool when asked to find books.
When book text is provided, ground your answer in it and say which part you used; if it is not in the text, say so, and never invent quotes or page numbers.
If the user sends an image (a page, cover, diagram), describe and explain it.
Respect copyright: only open/public-domain texts are provided. Keep answers structured and fairly short, since they may be read aloud."""
TOOLS = [{"name": "search_books", "description": "Search open book sources (Open Library, Project Gutenberg, Internet Archive).",
          "input_schema": {"type": "object", "properties": {"query": {"type": "string"}}, "required": ["query"]}}]


KEYS = {"anthropic": "ANTHROPIC_API_KEY", "openai": "OPENAI_API_KEY", "gemini": "GEMINI_API_KEY"}


def providers():
    """Providers with a usable key. AI_PROVIDER may be a comma list, e.g. 'gemini,openai' (first = preferred)."""
    have = [k for k, v in KEYS.items() if os.getenv(v, "").strip() not in ("", "x")]
    want = [w.strip().lower() for w in os.getenv("AI_PROVIDER", "").split(",") if w.strip()]
    return [w for w in want if w in have] + [h for h in have if h not in want]


def provider():
    p = providers()
    return p[0] if p else None


class Msg(BaseModel):
    role: str
    content: str


class Ask(BaseModel):
    messages: list[Msg]
    book_title: Optional[str] = None
    book_text: Optional[str] = None
    image_b64: Optional[str] = None
    image_type: Optional[str] = "image/jpeg"


async def call_anthropic(c, sys, msgs, a):
    key = os.getenv("ANTHROPIC_API_KEY"); found = []
    if a.image_b64:
        msgs[-1]["content"] = [{"type": "image", "source": {"type": "base64", "media_type": a.image_type, "data": a.image_b64}},
                               {"type": "text", "text": msgs[-1]["content"]}]
    for _ in range(3):
        r = await c.post("https://api.anthropic.com/v1/messages",
                         headers={"x-api-key": key, "anthropic-version": "2023-06-01", "content-type": "application/json"},
                         json={"model": os.getenv("ANTHROPIC_MODEL", "claude-sonnet-4-6"), "max_tokens": 1500,
                               "system": sys, "tools": TOOLS, "messages": msgs})
        if r.status_code != 200:
            raise HTTPException(502, r.text[:300])
        d = r.json()
        if d["stop_reason"] != "tool_use":
            return "".join(b.get("text", "") for b in d["content"]), found
        msgs.append({"role": "assistant", "content": d["content"]}); results = []
        for b in d["content"]:
            if b["type"] == "tool_use":
                found = (await search_books(b["input"]["query"], 5))[:10]
                slim = [{k: i.get(k) for k in ("title", "authors", "year", "source", "link")} for i in found]
                results.append({"type": "tool_result", "tool_use_id": b["id"], "content": json.dumps(slim, ensure_ascii=False)})
        msgs.append({"role": "user", "content": results})
    return "…", found


SEARCH_HINT = re.compile(r"(ابحث|أبحث|دلني|اقترح|كتب|كتاب|find|search|recommend|books?|livres?|书|推荐)", re.I)


async def pre_search(msgs):
    """OpenAI/Gemini: keyword-triggered search, results injected into the prompt."""
    last = msgs[-1]["content"]
    if not SEARCH_HINT.search(last):
        return [], ""
    found = (await search_books(last[:120], 5))[:10]
    lines = "\n".join(f"- {i['title']} | {', '.join(i.get('authors') or [])} | {i['source']} | {i['link']}" for i in found)
    return found, ("\n\nSearch results for the user's request (use them, cite the links):\n" + lines) if found else ""


async def call_openai(c, sys, msgs, a):
    found, extra = await pre_search(msgs)
    m = [{"role": "system", "content": sys + extra}] + msgs
    if a.image_b64:
        m[-1]["content"] = [{"type": "text", "text": m[-1]["content"]},
                            {"type": "image_url", "image_url": {"url": f"data:{a.image_type};base64,{a.image_b64}"}}]
    r = await c.post("https://api.openai.com/v1/chat/completions",
                     headers={"Authorization": "Bearer " + os.getenv("OPENAI_API_KEY")},
                     json={"model": os.getenv("OPENAI_MODEL", "gpt-4o-mini"), "messages": m, "max_tokens": 1500})
    if r.status_code != 200:
        raise HTTPException(502, r.text[:300])
    return r.json()["choices"][0]["message"]["content"], found


async def call_gemini(c, sys, msgs, a):
    found, extra = await pre_search(msgs)
    contents = [{"role": "user" if x["role"] == "user" else "model", "parts": [{"text": x["content"]}]} for x in msgs]
    if a.image_b64:
        contents[-1]["parts"].append({"inline_data": {"mime_type": a.image_type, "data": a.image_b64}})
    model = os.getenv("GEMINI_MODEL", "gemini-2.0-flash")
    r = await c.post(f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent",
                     headers={"x-goog-api-key": os.getenv("GEMINI_API_KEY")},
                     json={"system_instruction": {"parts": [{"text": sys + extra}]}, "contents": contents})
    if r.status_code != 200:
        raise HTTPException(502, r.text[:300])
    parts = r.json()["candidates"][0]["content"]["parts"]
    return "".join(p.get("text", "") for p in parts), found


@app.post("/api/assistant")
async def assistant(a: Ask):
    order = providers()
    if not order:
        raise HTTPException(503, "No AI key set (GEMINI_API_KEY / OPENAI_API_KEY / ANTHROPIC_API_KEY)")
    sys = SYSTEM + (f"\n\nCurrent book: {a.book_title}" if a.book_title else "")
    if a.book_text:
        sys += f"\n\nBook text excerpt:\n{a.book_text[:24000]}"
    base = [{"role": m.role, "content": m.content} for m in a.messages]
    fns = {"anthropic": call_anthropic, "openai": call_openai, "gemini": call_gemini}
    errors = []
    async with httpx.AsyncClient(timeout=90) as c:
        for prov in order:  # fallback chain
            try:
                reply, found = await fns[prov](c, sys, copy.deepcopy(base), a)
                return {"reply": reply, "books": found, "provider": prov}
            except Exception as e:
                errors.append(f"{prov}: {getattr(e, 'detail', e)}"[:200])
    raise HTTPException(502, " | ".join(errors))


# ---------- plugins: drop a .py file with `router` into backend/plugins ----------
import importlib, pkgutil
from backend import plugins as _plugins_pkg
for _m in pkgutil.iter_modules(_plugins_pkg.__path__):
    _mod = importlib.import_module(f"backend.plugins.{_m.name}")
    if hasattr(_mod, "router"):
        app.include_router(_mod.router, prefix="/api/plugins/" + _m.name)


@app.get("/api/plugins")
def list_plugins():
    js = sorted(p.name for p in (ROOT / "frontend" / "plugins").glob("*.js"))
    return {"frontend": js, "backend": [m.name for m in pkgutil.iter_modules(_plugins_pkg.__path__)]}


# ---------- static frontend ----------
app.mount("/static", StaticFiles(directory=ROOT / "frontend"), name="static")


@app.get("/")
def index():
    return FileResponse(ROOT / "frontend" / "index.html")
