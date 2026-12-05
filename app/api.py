import datetime
import re

from flask import jsonify, request

from app import app
from app.mars.marsdate import MarsDate

# The Zubrin calendar starts on 1 January 1961 (1 Gemini I). MarsDate gives
# meaningless results before then ("0 Gemini I", year "N"), so the API
# rejects those dates instead of passing them through.
CALENDAR_START = datetime.date(1961, 1, 1)

# Exactly YYYY-MM-DD with ASCII digits. \d is not used because it also
# matches non-ASCII digits.
DATE_PATTERN = re.compile(r"[0-9]{4}-[0-9]{2}-[0-9]{2}")


def error(message):
    return jsonify(error=message), 400


@app.route('/api/marsdate')
def api_marsdate():
    raw_date = request.args.get('date')
    if raw_date is None:
        return error("Missing 'date' parameter. Use YYYY-MM-DD.")

    if not DATE_PATTERN.fullmatch(raw_date):
        return error("Invalid date format. Use YYYY-MM-DD.")

    try:
        earth_date = datetime.date.fromisoformat(raw_date)
    except ValueError:
        return error("Not a real calendar date.")

    if earth_date < CALENDAR_START:
        return error("The Mars calendar starts on 1961-01-01.")

    mars_date = MarsDate().get_date(earth_date)
    return jsonify(earth_date=earth_date.isoformat(), mars_date=mars_date)
