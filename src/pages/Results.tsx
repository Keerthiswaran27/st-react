import { useNavigate, useLocation } from "react-router-dom";

export default function Results() {
  const navigate = useNavigate();
  const location = useLocation();

  const { from, to } = location.state || {};

  const flights = [
    { from: "Chennai", to: "Bangalore", price: "₹2500", airline: "IndiGo" },
    { from: "Chennai", to: "Delhi", price: "₹5000", airline: "Air India" },
    { from: "Bangalore", to: "Chennai", price: "₹2600", airline: "SpiceJet" },
    { from: "Bangalore", to: "Delhi", price: "₹4500", airline: "Vistara" },
    { from: "Delhi", to: "Chennai", price: "₹4800", airline: "IndiGo" },
    { from: "Delhi", to: "Bangalore", price: "₹4300", airline: "Air India" }
  ];

  const filteredFlights = flights.filter(
    (f) => f.from === from && f.to === to
  );

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.title}>✈️ Flights</h1>
        <p style={styles.route}>{from} → {to}</p>

        {filteredFlights.length > 0 ? (
          filteredFlights.map((f, index) => (
            <div key={index} style={styles.card}>
              
              <div style={styles.left}>
                <h3 style={styles.airline}>{f.airline}</h3>
                <p style={styles.time}>08:00 → 10:30</p>
                <p style={styles.duration}>2h 30m</p>
              </div>

              <div style={styles.middle}>
                <p style={styles.city}>{f.from}</p>
                <p style={styles.arrow}>→</p>
                <p style={styles.city}>{f.to}</p>
              </div>

              <div style={styles.right}>
                <h2 style={styles.price}>{f.price}</h2>
                <button
                  id={`bookBtn-${index}`}
                  style={styles.button}
                  onClick={() => navigate("/payment")}
                >
                  Book
                </button>
              </div>

            </div>
          ))
        ) : (
          <p style={styles.noFlights}>No flights available 😔</p>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    width: "100vw",
    padding: "40px",
    background: "linear-gradient(135deg, #8360c3, #2ebf91)",
    fontFamily: "Segoe UI, sans-serif"
  },

  container: {
    maxWidth: "800px",
    margin: "auto",
    textAlign: "center"
  },

  title: {
    color: "white",
    marginBottom: "5px"
  },

  route: {
    color: "#eee",
    marginBottom: "25px"
  },

  card: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px",
    marginBottom: "15px",
    borderRadius: "12px",
    background: "white",
    boxShadow: "0 6px 20px rgba(0,0,0,0.2)"
  },

  left: {
    textAlign: "left"
  },

  airline: {
    margin: 0,
    color: "#333"
  },

  time: {
    fontSize: "14px",
    color: "#666"
  },

  duration: {
    fontSize: "12px",
    color: "#999"
  },

  middle: {
    textAlign: "center"
  },

  city: {
    fontWeight: "bold"
  },

  arrow: {
    fontSize: "18px",
    color: "#555"
  },

  right: {
    textAlign: "right"
  },

  price: {
    margin: "0 0 10px 0",
    color: "#2ebf91"
  },

  button: {
    padding: "8px 15px",
    border: "none",
    borderRadius: "6px",
    background: "#ff7e5f",
    color: "white",
    cursor: "pointer"
  },

  noFlights: {
    color: "white",
    marginTop: "20px"
  }
};