import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Search() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const cities = ["Chennai", "Bangalore", "Delhi"];

  const handleSearch = () => {
    if (!from || !to || !date) {
      setError("Fill all fields");
    } else if (from === to) {
      setError("From and To cannot be same");
    } else if (new Date(date) < new Date()) {
      setError("Invalid date");
    } else {
      navigate("/results", {
        state: { from, to }
      });
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>🔍 Search Flights</h1>
        <p style={styles.subtitle}>Find your next journey ✈️</p>

        {/* FROM */}
        <select
          id="from"
          style={styles.input}
          onChange={(e) => setFrom(e.target.value)}
        >
          <option value="">From</option>
          {cities.map((city) => (
            <option key={city}>{city}</option>
          ))}
        </select>

        {/* TO */}
        <select
          id="to"
          style={styles.input}
          onChange={(e) => setTo(e.target.value)}
        >
          <option value="">To</option>
          
          {cities.map((city) => (
            <option key={city}>{city}</option>
            
          ))}
        </select>

        {/* DATE */}
        <input
          id="date"
          type="date"
          style={styles.input}
          onChange={(e) => setDate(e.target.value)}
        />

        {/* BUTTON */}
        <button id="searchBtn" style={styles.button} onClick={handleSearch}>
          Search Flights
        </button>

        {/* ERROR */}
        {error && <p id="searchError" style={styles.error}>{error}</p>}
      </div>
    </div>
  );
}

const styles = {
  page: {
    height: "100vh",
    width: "100vw",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #1c92d2, #f2fcfe)",
    fontFamily: "Segoe UI, sans-serif"
  },

  card: {
    width: "400px",
    padding: "35px",
    borderRadius: "15px",
    background: "rgba(255, 255, 255, 0.2)",
    backdropFilter: "blur(12px)",
    boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
    textAlign: "center"
  },

  title: {
    marginBottom: "5px",
    fontSize: "26px",
    fontWeight: "bold",
    color: "#333"
  },

  subtitle: {
    marginBottom: "25px",
    fontSize: "14px",
    color: "#555"
  },

  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    borderRadius: "8px",
    border: "none",
    outline: "none",
    fontSize: "14px"
  },

  button: {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    background: "linear-gradient(to right, #ff7e5f, #feb47b)",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "0.3s"
  },

  error: {
    marginTop: "10px",
    color: "red",
    fontSize: "14px"
  }
};