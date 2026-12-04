# marstime_flask

A Flask site that converts Earth dates to Robert Zubrin's Mars calendar (see `README.md`). It is being converted to a Vue 3 + Vite front end on the `vue-conversion` branch.

## Rules

1. `app/mars/marsdate.py` stays unchanged, and the existing 9 tests in `app/mars/tests/test_marsdate.py` keep passing without edits.
2. Don't fix anything the user didn't ask for. Flag it instead.
3. Stop after each step so the user can review the diff before you summarize it.
4. In the blind comparison, never say which version has the planted bug.

## Commands

- Set up (once; tested with Python 3.10.4): `python -m venv venv`, then `.\venv\Scripts\python.exe -m pip install -r requirements.txt`
- Run the tests: `.\venv\Scripts\python.exe -m pytest -q` (checked 2026-12-04: `9 passed`)
- Run the app: `.\venv\Scripts\python.exe run.py`, then open http://127.0.0.1:5000 (not yet checked)

## Layout

- `app/mars/marsdate.py`: the date conversion (`MarsDate`)
- `app/mars/tests/test_marsdate.py`: pytest tests
- `app/views.py`: Flask routes
- `app/templates/`, `app/static/`: Jinja templates and Bootstrap 3 assets
- `requirements.txt`: full `pip freeze` of `venv/` (Python 3.10.4)
