"""مثال إضافة: ضع ملفاً مثل هذا في backend/plugins وسيُحمَّل تلقائياً على /api/plugins/<الاسم>/..."""
from fastapi import APIRouter
router = APIRouter()

@router.get("/ping")
def ping():
    return {"ok": True, "plugin": "hello"}
