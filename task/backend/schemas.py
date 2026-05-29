from pydantic import BaseModel, field_validator
from datetime import datetime


class Signal(BaseModel):
    id: str
    symbol: str
    action: str
    price: float
    timestamp: str

    @field_validator("id")
    @classmethod
    def check_id(cls, v):
        if not v.strip():
            raise ValueError("id cannot be empty")
        return v.strip()

    @field_validator("symbol")
    @classmethod
    def check_symbol(cls, v):
        if not v.strip():
            raise ValueError("symbol cannot be empty")
        return v.upper()

    @field_validator("action")
    @classmethod
    def check_action(cls, v):
        value = v.upper()

        if value not in ["BUY", "SELL"]:
            raise ValueError("action must be BUY or SELL")

        return value

    @field_validator("price")
    @classmethod
    def check_price(cls, v):
        if v <= 0:
            raise ValueError("price must be greater than 0")
        return v

    @field_validator("timestamp")
    @classmethod
    def check_timestamp(cls, v):
        try:
            datetime.fromisoformat(v.replace("Z", "+00:00"))
            return v
        except:
            raise ValueError("invalid timestamp format")