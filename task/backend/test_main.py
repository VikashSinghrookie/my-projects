from fastapi.testclient import TestClient
from main import app

client = TestClient(app)


def test_home():
    response = client.get("/")
    assert response.status_code == 200


def test_add_signal():

    data = {
        "id": "1",
        "symbol": "AAPL",
        "action": "BUY",
        "price": 180,
        "timestamp": "2026-05-28T10:00:00Z"
    }

    response = client.post("/signals", json=data)

    assert response.status_code == 200


def test_duplicate_signal():

    data = {
        "id": "dup1",
        "symbol": "BTC",
        "action": "BUY",
        "price": 60000,
        "timestamp": "2026-05-28T10:00:00Z"
    }

    client.post("/signals", json=data)

    response = client.post("/signals", json=data)

    assert response.status_code == 409


def test_invalid_price():

    data = {
        "id": "2",
        "symbol": "TSLA",
        "action": "BUY",
        "price": -10,
        "timestamp": "2026-05-28T10:00:00Z"
    }

    response = client.post("/signals", json=data)

    assert response.status_code == 400


def test_invalid_action():

    data = {
        "id": "3",
        "symbol": "TSLA",
        "action": "HOLD",
        "price": 200,
        "timestamp": "2026-05-28T10:00:00Z"
    }

    response = client.post("/signals", json=data)

    assert response.status_code == 400


def test_get_signals():

    response = client.get("/signals")

    assert response.status_code == 200