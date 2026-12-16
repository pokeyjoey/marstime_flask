# marstime_flask

A Flask site that converts Earth dates to Robert Zubrin's Mars calendar (see `README.md`). It is being converted to a Vue 3 + Vite front end on the `vue-conversion` branch.


## Rules

1. Keep the tests in `app/mars/tests/` passing. If you change `marsdate.py`, run the tests and update them only when the old expected value was wrong, and say why.
2. Don't fix anything the user didn't ask for. Flag it instead.
3. Work through a task without stopping for review. Commit after each working step with a clear message, then give a short summary at the end.

## Commands

- Set up (once; tested with Python 3.10.4): `python -m venv venv`, then `.\venv\Scripts\python.exe -m pip install -r requirements.txt`
- Run the tests: `.\venv\Scripts\python.exe -m pytest -q` (checked 2026-12-04: `9 passed`)
- Run the app: `.\venv\Scripts\python.exe run.py`, then open http://127.0.0.1:5000 (not yet checked)

- Static site, run in `web/`: `npm install` (once), `npm run dev`, `npm test`, `npm run build`

## Layout

- `web/`: the Vue 3 + Vite static site, hosted on Cloudflare Pages (see `web/README.md`)
- `web/src/lib/marsdate.js`: JavaScript port of `marsdate.py`; keep the two in step
- `app/mars/marsdate.py`: the date conversion (`MarsDate`)
- `app/mars/tests/test_marsdate.py`: pytest tests
- `app/views.py`: Flask routes
- `app/templates/`, `app/static/`: Jinja templates and Bootstrap 3 assets
- `requirements.txt`: full `pip freeze` of `venv/` (Python 3.10.4)
