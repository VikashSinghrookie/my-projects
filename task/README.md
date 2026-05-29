# Trading Signal Ingestion Dashboard

A lightweight, robust trading signal ingestion platform built with a Python FastAPI backend (persisted via SQLite) and an interactive, glassmorphic React dashboard frontend.

---

## Technical Stack & Architecture Decisions

1. **Backend**: **Python 3 + FastAPI**
   - **Why FastAPI?** Offers high performance, out-of-the-box asynchronous request support, automated OpenAPI docs (`/docs`), and native Pydantic schema validation.
   - **Database (SQLite)**: Selected SQLite because it is self-contained, serverless, requires zero configuration, and stores data in a single local file (`signals.db`). This ensures the app is extremely easy to run and test locally, while still providing full SQL queries, ACID compliance, and indexes for performant sorting/filtering.
2. **Frontend**: **React 18 + Vite + Custom CSS**
   - **Why Vite?** Provides a blazingly fast development server and hot-module reloading.
   - **Styling**: Structured using modern Vanilla CSS custom properties. It delivers a premium, dark-themed, glassmorphic trading terminal aesthetic that wows at first glance, while keeping bundle sizes minimal.
3. **Data Validation**:
   - Strictly enforced at the API schema boundary using **Pydantic** validators:
     - `id`: Non-empty, non-whitespace string.
     - `symbol`: Uppercase alphanumeric ticker symbol (e.g. `AAPL`, `BTC`).
     - `action`: Restricts values strictly to `BUY` or `SELL`.
     - `price`: Floating-point value strictly greater than `0`.
     - `timestamp`: Valid ISO 8601 formatted timestamp string.
4. **Deduplication**:
   - Enforced at the database layer via a `PRIMARY KEY` constraint on the `signals.id` column.
   - The backend catches `sqlite3.IntegrityError` upon inserting duplicates and returns a readable `409 Conflict` HTTP response detailing the collision.

---

## How to Run Locally

### Prerequisites
- **Python 3.8+**
- **Node.js 18+ & npm**

### 1. Running the Backend Server
From the root folder:

```bash
# Navigate to backend directory
cd backend

# Create a virtual environment
python -m venv venv

# Activate the virtual environment
# On Windows (PowerShell):
.\venv\Scripts\activate
# On Windows (CMD):
.\venv\Scripts\activate.bat
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run the FastAPI server (it runs on http://localhost:8000)
uvicorn main:app --reload
```

*The API is now running at `http://localhost:8000`. You can inspect the interactive OpenAPI documentation at `http://localhost:8000/docs`.*

### 2. Running the Frontend Dashboard
Open a new terminal window/tab:

```bash
# Navigate to frontend directory
cd frontend

# Install package dependencies
npm install

# Run the development server
npm run dev
```

*The dashboard is now running at `http://localhost:5173`. Open this URL in your web browser.*

---

## Running Backend Unit Tests

A comprehensive integration/unit test suite is provided in `backend/test_main.py` using `pytest` and FastAPI's `TestClient`. It tests:
- Valid signal ingestion (`201 Created`).
- Input validation edge cases: negative price, invalid action, malformed timestamp, empty/missing fields (`400 Bad Request`).
- Primary key deduplication (`409 Conflict`).
- Ticker symbol filtering (`GET /signals?symbol=AAPL`).
- Chronological sorting (newest timestamp first).

To execute the tests, run the following in your backend directory (with virtual environment active):

```bash
pytest -v
```

---

## Assumptions Made

1. **Timestamps**: Incoming timestamps are strings containing valid ISO 8601 date-times (e.g., `2026-05-28T21:58:43Z` or `2026-05-28T21:58:43.123+00:00`). The backend parses them using Python's `datetime.fromisoformat` to verify correctness and formats them cleanly.
2. **Duplicate Behavior**: A duplicate signal ID is considered a business collision. We reject it with a `409 Conflict` status code and return a clear description of the collision to let the sender know.
3. **Mock Data Sandbox**: To make it extremely easy to evaluate, we included a **Validation Sandbox** in the UI dashboard. Clicking any button auto-fills the ingestion form and submits a payload testing specific validation constraints (valid random, duplicate ID, negative price, unknown action, missing fields, etc.).

---

## Scaling to Thousands of Signals per Second (Bonus Question)

> If signals could arrive thousands per second, the first thing I would change is to **decouple the ingestion API from the database writes by introducing a message broker (e.g., Apache Kafka, RabbitMQ, or AWS SQS) and an in-memory deduplication cache (e.g., Redis).**
>
> 1. The `POST /signals` endpoint would perform lightweight schema validation and check an in-memory Redis cache (using `SETNX` with a short TTL) to reject duplicates in $O(1)$ time ($<1$ms).
> 2. Valid, non-duplicate signals would be pushed directly to the message queue, allowing the API to return a `202 Accepted` response immediately.
> 3. Background worker microservices would pull batches of signals from the queue and perform bulk-insert writes into a scalable, write-optimized database (such as a TimescaleDB/PostgreSQL cluster or ClickHouse) to eliminate database write bottlenecks.
