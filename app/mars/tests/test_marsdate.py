import pytest
import datetime

from app.mars.marsdate import MarsDate

@pytest.fixture
def calendar():
    calendar = MarsDate()

    yield calendar

def test_get_correct_first_date_of_calendar(calendar):
    test_date = datetime.date(1961, 1, 1)
    mars_date = calendar.get_date(test_date)

    assert mars_date == '1 Gemini I'

def test_get_correct_mariner6_flyby(calendar):
    test_date = datetime.date(1969, 7, 31)
    mars_date = calendar.get_date(test_date)

    assert mars_date == '15 Sagittarius V'

def test_get_correct_mariner7_flyby(calendar):
    test_date = datetime.date(1969, 8, 5)
    mars_date = calendar.get_date(test_date)

    assert mars_date == '20 Sagittarius V'

def test_get_correct_mariner9_orbit(calendar):
    test_date = datetime.date(1971, 11, 14)
    mars_date = calendar.get_date(test_date)

    assert mars_date == '20 Pisces VI'

def test_get_correct_mars2_mars3_land(calendar):
    test_date = datetime.date(1971, 12, 2)
    mars_date = calendar.get_date(test_date)

    assert mars_date == '37 Pisces VI'

def test_get_correct_viking1_arrives_in_orbit(calendar):
    test_date = datetime.date(1976, 6, 19)
    mars_date = calendar.get_date(test_date)

    assert mars_date == '41 Leo IX'

def test_get_correct_viking2_landing(calendar):
    test_date = datetime.date(1976, 9, 3)
    mars_date = calendar.get_date(test_date)

    assert mars_date == '49 Virgo IX'

def test_get_correct_viking1_landing(calendar):
    test_date = datetime.date(1976, 7, 20)
    mars_date = calendar.get_date(test_date)

    assert mars_date == '5 Virgo IX'

def test_get_correct_date_2015(calendar):
    test_date = datetime.date(2015, 1, 27)
    mars_date = calendar.get_date(test_date)

    assert mars_date == '48 Pisces XXIX'

@pytest.mark.parametrize('test_date, expected', [
    (datetime.date(1964, 9, 29), '55 Taurus II'),
    (datetime.date(1964, 9, 30), '56 Taurus II'),
    (datetime.date(1964, 10, 1), '56 Taurus II'),  # was '0 Gemini III'
    (datetime.date(1964, 10, 2), '1 Gemini III'),
])
def test_new_year_has_no_day_zero(calendar, test_date, expected):
    # An Earth day is shorter than a sol, so two Earth dates in a row can
    # share a Mars date.
    assert calendar.get_date(test_date) == expected

def test_no_sol_is_skipped_at_new_year(calendar):
    # In 1968 one date rounds to 55 Taurus and the next used to be
    # '0 Gemini V'. Counting that as 1 Gemini would skip 56 Taurus.
    dates = [calendar.get_date(datetime.date(1968, month, day))
             for month, day in [(6, 30), (7, 1), (7, 2)]]

    assert dates == ['55 Taurus IV', '56 Taurus IV', '1 Gemini V']
