import React, { useState, useEffect } from "react";

function SignalForm({ addSignal }) {
  // Current Date + Time Helper
  const getCurrentDateTime = () => {
    const now = new Date();

    return (
      now.getFullYear() +
      "-" +
      String(now.getMonth() + 1).padStart(2, "0") +
      "-" +
      String(now.getDate()).padStart(2, "0") +
      "T" +
      String(now.getHours()).padStart(2, "0") +
      ":" +
      String(now.getMinutes()).padStart(2, "0")
    );
  };

  // Form States
  const [id, setId] = useState("");
  const [symbol, setSymbol] = useState("");
  const [action, setAction] = useState("BUY");
  const [price, setPrice] = useState("");
  const [timestamp, setTimestamp] = useState(getCurrentDateTime());

  // Update timestamp when page loads
  useEffect(() => {
    setTimestamp(getCurrentDateTime());
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimestamp(getCurrentDateTime());
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const signal = {
      id: id || Date.now().toString(),
      symbol,
      action,
      price: parseFloat(price),
      timestamp: new Date(timestamp).toISOString(),
    };

    await addSignal(signal);

    setId("");
    setSymbol("");
    setPrice("");

    setTimestamp(getCurrentDateTime());
  };

  return (
    <div className="form-card">
      <h2>Add Signal</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Signal ID"
          value={id}
          onChange={(e) => setId(e.target.value)}
        />

        <input
          type="text"
          placeholder="Symbol"
          value={symbol}
          onChange={(e) => setSymbol(e.target.value.toUpperCase())}
          required
        />

        {/* BUY / SELL Buttons */}
        <div className="action-buttons">
          <button
            type="button"
            className={action === "BUY" ? "active-buy" : ""}
            onClick={() => setAction("BUY")}
          >
            BUY
          </button>

          <button
            type="button"
            className={action === "SELL" ? "active-sell" : ""}
            onClick={() => setAction("SELL")}
          >
            SELL
          </button>
        </div>

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />

        <input
          type="datetime-local"
          className="form-input"
          value={timestamp}
          onChange={(e) => setTimestamp(e.target.value)}
          required
        />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default SignalForm;
