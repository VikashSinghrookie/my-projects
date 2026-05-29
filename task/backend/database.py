import sqlite3

DB_NAME = "signals.db"


def connect_db():
    conn = sqlite3.connect(DB_NAME)
    conn.row_factory = sqlite3.Row
    return conn


def create_table():
    conn = connect_db()
    cur = conn.cursor()

    cur.execute("""
        CREATE TABLE IF NOT EXISTS signals(
            id TEXT PRIMARY KEY,
            symbol TEXT,
            action TEXT,
            price REAL,
            timestamp TEXT
        )
    """)

    conn.commit()
    conn.close()


def add_signal(data):
    conn = connect_db()
    cur = conn.cursor()

    cur.execute(
        "INSERT INTO signals VALUES (?, ?, ?, ?, ?)",
        (
            data["id"],
            data["symbol"],
            data["action"],
            data["price"],
            data["timestamp"]
        )
    )

    conn.commit()
    conn.close()


def get_signals(symbol=None):
    conn = connect_db()
    cur = conn.cursor()

    if symbol:
        cur.execute(
            "SELECT * FROM signals WHERE symbol LIKE ? ORDER BY timestamp DESC",
            (f"%{symbol.upper()}%",)
        )
    else:
        cur.execute(
            "SELECT * FROM signals ORDER BY timestamp DESC"
        )

    rows = cur.fetchall()
    conn.close()

    return [dict(row) for row in rows]