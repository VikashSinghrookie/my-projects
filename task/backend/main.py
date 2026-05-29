from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
import sqlite3

from database import create_table, add_signal, get_signals
from schemas import Signal

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def start():
    create_table()


@app.exception_handler(RequestValidationError)
async def validation_error(request, exc):
    errors = []

    for err in exc.errors():
        field = err["loc"][-1]
        msg = err["msg"].replace("Value error, ", "")
        errors.append(f"{field}: {msg}")

    return JSONResponse(
        status_code=400,
        content={
            "message": "Invalid signal data",
            "errors": errors
        }
    )


@app.get("/")
def home():
    return {"message": "Signal API running"}


@app.post("/signals")
def create_signal(signal: Signal):

    data = signal.model_dump()

    try:
        add_signal(data)

        return {
            "message": "signal added",
            "data": data
        }

    except sqlite3.IntegrityError:
        raise HTTPException(
            status_code=409,
            detail="signal already exists"
        )

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="something went wrong"
        )


@app.get("/signals")
def all_signals(symbol: str = Query(None)):

    data = get_signals(symbol)

    return data