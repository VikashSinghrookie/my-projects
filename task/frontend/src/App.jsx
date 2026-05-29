import React, { useEffect, useState } from "react";
import "./App.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Header from "./components/Header";
import SignalForm from "./components/SignalForm";
import FilterBar from "./components/FilterBar";
import SignalTable from "./components/SignalTable";

const API_URL = "http://localhost:8000";
function App() {
  const [signals, setSignals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [filter, setFilter] = useState("");

  useEffect(() => {
    fetchSignals();
  }, [filter]);

  const fetchSignals = async () => {
    setLoading(true);

    try {
      let url = `${API_URL}/signals`;

      if (filter.trim()) {
        url += `?symbol=${filter}`;
      }

      const response = await fetch(url);
      const data = await response.json();

      setSignals(data);
    } catch (error) {
      toast.error("Failed to load signals");
    }

    setLoading(false);
  };

  const addSignal = async (signalData) => {
    setMessage("");

    try {
      const response = await fetch(`${API_URL}/signals`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(signalData)
      });

      const data = await response.json();

      if (response.ok) {
        toast.success("Signal added successfully");
        fetchSignals();
      } else {
        toast.error(data.detail || data.message || "Something went wrong");
      }

    } catch (error) {
      toast.error("Server connection failed");
    }
  };

  return (

    <div className="container">
      <ToastContainer position="top-center" autoClose={3000} />
      <Header />

      <div className="main-content">

        <div className="left-section">
          <SignalForm addSignal={addSignal} />
        </div>

        <div className="right-section">

          <FilterBar
            filter={filter}
            setFilter={setFilter}
          />

          {loading ? (
            <p>Loading signals...</p>
          ) : (
            <SignalTable signals={signals} />
          )}

        </div>

      </div>

    </div>
  );
}

export default App;