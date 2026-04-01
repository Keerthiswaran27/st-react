import { useState } from "react";

export default function Payment() {
  const [card, setCard] = useState("");
  const [cvv, setCvv] = useState("");
  const [message, setMessage] = useState("");

  const validCard = "1234567812345678";
  const validCvv = "123";

  const handlePayment = () => {
    if (!card || !cvv) {
      setMessage("Fill all fields");
    } else if (card === validCard && cvv === validCvv) {
      setMessage("Booking Successful ✈️");
    } else {
      setMessage("Invalid payment details");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>💳 Payment</h1>
        <p style={styles.subtitle}>Secure your booking</p>

        {/* CARD NUMBER */}
        <input
          id="card"
          placeholder="Card Number"
          style={styles.input}
          maxLength={16}
          onChange={(e) => setCard(e.target.value)}
        />

        {/* CVV */}
        <input
          id="cvv"
          placeholder="CVV"
          maxLength={3}
          style={styles.input}
          onChange={(e) => setCvv(e.target.value)}
        />

        {/* BUTTON */}
        <button id="payBtn" style={styles.button} onClick={handlePayment}>
          Pay Now
        </button>

        {/* MESSAGE */}
        {message && (
          <p
            id="paymentMsg"
            style={
              message.includes("Successful")
                ? styles.success
                : styles.error
            }
          >
            {message}
          </p>
        )}

        {/* DEMO HINT */}
        <p style={styles.hint}>
          Test Card: 1234567812345678 | CVV: 123
        </p>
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
    background: "linear-gradient(135deg, #141e30, #243b55)",
    fontFamily: "Segoe UI, sans-serif"
  },

  card: {
    width: "380px",
    padding: "35px",
    borderRadius: "15px",
    background: "rgba(255,255,255,0.1)",
    backdropFilter: "blur(12px)",
    boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
    textAlign: "center",
    color: "white"
  },

  title: {
    marginBottom: "5px",
    fontSize: "26px"
  },

  subtitle: {
    marginBottom: "25px",
    fontSize: "14px",
    opacity: 0.8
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
    background: "linear-gradient(to right, #00c9ff, #92fe9d)",
    color: "#000",
    fontWeight: "bold",
    cursor: "pointer"
  },

  success: {
    marginTop: "15px",
    color: "#00ffcc",
    fontWeight: "bold"
  },

  error: {
    marginTop: "15px",
    color: "#ff6b6b"
  },

  hint: {
    marginTop: "15px",
    fontSize: "12px",
    opacity: 0.7
  }
};