<div align="center">

# 📚 مكتبة العلم والإيمان
### AL-ILM WA AL-IMAN — Global Digital Library

*المعرفة نور، والعلم طريق الحضارة*
*Knowledge is light, and science is the road of civilisation*

![Python](https://img.shields.io/badge/Python-3.12-7c3aed?logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-backend-9333ea?logo=fastapi&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-ready-6d28d9?logo=docker&logoColor=white)
![Deploy](https://img.shields.io/badge/Deploy-Render-000000)
![Languages](https://img.shields.io/badge/UI-AR%20%7C%20EN%20%7C%20中文%20%7C%20FR%20%7C%20ES%20%7C%20TR-c026d3)

[العربية](#-بالعربية) · [English](#-english)

</div>

---

## 🇸🇦 بالعربية

مكتبة رقمية عالمية تجمع الكتب المفتوحة من مصادر متعددة في مكان واحد، مع قارئ كتب ومساعد ذكي يشرح الكتب بالنص والصوت والصور.

### المزايا
- 🔎 **بحث موحّد** في Open Library وProject Gutenberg وInternet Archive.
- 📖 **قارئ كتب**: تكبير وتصغير الخط، وضع ليلي، حفظ موضع القراءة، وقارئ Internet Archive المدمج.
- 🤖 **مساعد ذكي متعدد الوسائط**: أسئلة نصية، إدخال وإخراج صوتي، وتحليل صور الصفحات والأغلفة. يبحث عن الكتب ويشرح الفصل المفتوح.
- 🔌 **مزوّدون متعددون**: Anthropic أو OpenAI أو Gemini، بمفتاح واحد.
- 🎬 **فيديوهات**: إضافة روابط يوتيوب أو mp4 من قسم الإدارة.
- 🌍 **واجهة بست لغات**، والمساعد يجيب بأي لغة.
- 🧩 **نظام إضافات**: ملف `.py` في `backend/plugins/` وملف `.js` في `frontend/plugins/` يُحمَّلان تلقائياً.
- 🎨 تصميم بنفسجي وأسود، يدعم العربية (RTL).

> المكتبة تعرض الكتب **المفتوحة والمصرّح بها فقط** احتراماً لحقوق النشر.

### التشغيل محلياً
```bash
python -m venv venv && source venv/bin/activate      # ويندوز: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env          # ضع مفتاح مزوّد واحد على الأقل + ADMIN_TOKEN
set -a; source .env; set +a
uvicorn backend.main:app --reload
```
ثم افتح http://localhost:8000

### Docker
```bash
docker compose up -d --build
```

### النشر على Render
1. ارفع المشروع إلى GitHub (يجب أن يكون `render.yaml` في جذر المستودع).
2. في Render: **New ← Blueprint** ثم اختر المستودع.
3. من **Environment** أضف `AI_PROVIDER` ومفتاح مزوّدك (`GEMINI_API_KEY` أو `OPENAI_API_KEY` أو `ANTHROPIC_API_KEY`).

> 🔐 لا تضع المفاتيح داخل الكود أو المستودع. مكانها `.env` أو متغيرات البيئة فقط.

### الإعدادات (`.env`)
| المتغير | الوظيفة |
|---|---|
| `AI_PROVIDER` | `anthropic` أو `openai` أو `gemini` (تلقائي حسب المفتاح) |
| `ANTHROPIC_API_KEY` / `OPENAI_API_KEY` / `GEMINI_API_KEY` | مفتاح المساعد |
| `ADMIN_TOKEN` | رمز إضافة الفيديوهات وحذفها |
| `WHATSAPP_NUMBER` | رقم واتساب بصيغة دولية بدون `+` |
| `INSTAGRAM_URL` · `FACEBOOK_URL` · `YOUTUBE_URL` | روابط الحسابات |

### الهيكل
```
backend/        FastAPI: البحث، النصوص، الفيديو، المساعد، الإضافات
frontend/       واجهة HTML/CSS/JS (بدون بناء)
Dockerfile · docker-compose.yml · render.yaml
```

---

## 🌐 English

A global digital library that brings open books from several sources into one place, with a reader and a multimodal AI assistant that explains books through text, voice and images.

### Features
- 🔎 **Unified search** across Open Library, Project Gutenberg and Internet Archive.
- 📖 **Reader**: font size, night mode, saved reading position, embedded Internet Archive viewer.
- 🤖 **Multimodal assistant**: text chat, voice in/out, and image understanding (pages, covers). It finds books and explains the open one you are reading.
- 🔌 **Multiple providers**: Anthropic, OpenAI or Gemini, with a single key.
- 🎬 **Videos**: add YouTube or mp4 links from the admin section.
- 🌍 **Six UI languages**; the assistant replies in any language.
- 🧩 **Plugin system**: drop a `.py` in `backend/plugins/` and a `.js` in `frontend/plugins/`; both load automatically.
- 🎨 Purple-and-black theme with full RTL support.

> Only **open and permitted** books are listed, in respect of copyright.

### Quick start
```bash
python -m venv venv && source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env     # set one AI key and ADMIN_TOKEN
set -a; source .env; set +a
uvicorn backend.main:app --reload
```
Open http://localhost:8000. Or run `docker compose up -d --build`.

### Deploy on Render
Push the repo to GitHub with `render.yaml` at the root, choose **New → Blueprint**, then add `AI_PROVIDER` and your provider key under **Environment**. Never commit API keys.

### Writing a plugin
```python
# backend/plugins/hello.py  ->  GET /api/plugins/hello/ping
from fastapi import APIRouter
router = APIRouter()

@router.get("/ping")
def ping(): return {"ok": True}
```
```js
// frontend/plugins/hello.js
Library.addNav("✦ Plugin", () => alert("Hello"));
```

---

## 👨‍💻 المطوّر | Developer

**Abdulrahman Jamil Brq** — B.Sc. in Artificial Intelligence & Data Science

[Instagram](https://www.instagram.com/abdulrahmanbrq.776044873) · [Facebook](https://www.facebook.com/abdulrahmanbrq.776044873) · [YouTube](https://youtube.com/@abdulrahmanbrq) · [WhatsApp](https://wa.me/967776044873)

<div align="center"><sub>© مكتبة العلم والإيمان — Al-Ilm wa Al-Iman</sub></div>
