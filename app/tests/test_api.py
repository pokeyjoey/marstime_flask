import pytest

from app import app


@pytest.fixture
def client():
    app.config['TESTING'] = True
    with app.test_client() as client:
        yield client


def get_marsdate(client, date):
    return client.get('/api/marsdate', query_string={'date': date})


def test_article_worked_example(client):
    # calendar_calculate.html works this example by hand: 47 Scorpius XVIII.
    response = get_marsdate(client, '1993-11-23')

    assert response.status_code == 200
    assert response.get_json() == {
        'earth_date': '1993-11-23',
        'mars_date': '47 Scorpius XVIII',
    }


def test_first_day_of_calendar(client):
    response = get_marsdate(client, '1961-01-01')

    assert response.status_code == 200
    assert response.get_json()['mars_date'] == '1 Gemini I'


def test_missing_date_is_rejected(client):
    response = client.get('/api/marsdate')

    assert response.status_code == 400
    assert 'error' in response.get_json()


@pytest.mark.parametrize('bad_date', [
    '',
    'abc',
    '1993/11/23',
    '23-11-1993',
    '1993-1-5',
    '1993-11-23T00:00',
])
def test_badly_formatted_date_is_rejected(client, bad_date):
    response = get_marsdate(client, bad_date)

    assert response.status_code == 400
    assert 'error' in response.get_json()


@pytest.mark.parametrize('impossible_date', ['2015-02-30', '2015-13-01'])
def test_impossible_date_is_rejected(client, impossible_date):
    response = get_marsdate(client, impossible_date)

    assert response.status_code == 400
    assert 'error' in response.get_json()


def test_date_before_calendar_start_is_rejected(client):
    response = get_marsdate(client, '1960-12-31')

    assert response.status_code == 400
    assert 'error' in response.get_json()


@pytest.mark.xfail(
    strict=True,
    raises=AssertionError,
    reason="Known bug: day 0 near the Mars new year (marsdate.py:71, :106)",
)
def test_day_of_month_is_never_zero(client):
    # Months start on sol 1, so "0 Gemini" should not exist. Today MarsDate
    # returns "0 Gemini III" for this date, so this test is expected to fail.
    # Once the bug is fixed it passes, strict=True reports that as a failure,
    # and the xfail marker should be removed.
    response = get_marsdate(client, '1964-10-01')

    assert response.status_code == 200
    day = int(response.get_json()['mars_date'].split()[0])
    assert day >= 1
