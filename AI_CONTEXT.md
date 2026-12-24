# AI_CONTEXT — Institute Management System (IMS)
- **Stack:** FastAPI, SQLite (WAL + FTS5), Jinja2, Vanilla CSS/JS, Pydantic v2.
- **Entry:** `src/app.py` (routers in `src/api/`, HTML pages in `src/web/pages.py`).
- **Layout:** `src/{api,core,database,models,services,web}`, `templates/`, `static/{css,js}`, `scripts/seed_demo_data.py`, `tests/`.
- **Run:** `.\.venv\Scripts\python.exe -m uvicorn src.app:app --port 8000 --reload`
- **Test/Lint:** `.\.venv\Scripts\python.exe -m ruff check .` | `.\.venv\Scripts\python.exe -m pytest -q` (346 pass).
- **Env:** Requires `SECRET_KEY` (fails closed at startup if unset).
- **Key Routes:** `/` (dashboard), `/welcome` (landing), `/ui-suite` (macro preview), `/finance`, `/portal`, `/docs`.
- **UI Tokens:** Opaque ink navy (`#0d1520`/`#131e2d`/`#1a2738`), parchment (`#f4f1ea`), brass accent (`#c99a45`); no glass/glow.
- **Rules:** Keep `UPGRADE_PLAN.md` untracked; check `git status` before committing.
