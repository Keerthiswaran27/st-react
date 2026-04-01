import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const validUsers = [
    { username: "admin", password: "1234" },
    { username: "tester", password: "1111" }
  ];

  const handleLogin = () => {
    if (!username || !password) {
      setError("All fields required");
      return;
    }

    const userValid = validUsers.some(
      (u) => u.username === username && u.password === password
    );

    if (userValid) {
      navigate("/search");
    } else {
      setError("Invalid credentials");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>✈️ SkyBook</h1>
        <p style={styles.subtitle}>Book flights effortlessly</p>

        <input
          id="username"
          placeholder="Username"
          style={styles.input}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          id="password"
          type="password"
          placeholder="Password"
          style={styles.input}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button id="loginBtn" style={styles.button} onClick={handleLogin}>
          Login
        </button>

        {error && <p id="loginError" style={styles.error}>{error}</p>}

        <p style={styles.hint}>
          Demo: admin/1234 | tester/1111
        </p>
      </div>
    </div>
  );
}

const styles = {
  page: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
    fontFamily: "Segoe UI, sans-serif"
  },

  card: {
    width: "350px",
    padding: "35px",
    borderRadius: "15px",
    background: "rgba(255, 255, 255, 0.1)",
    backdropFilter: "blur(12px)",
    boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
    textAlign: "center",
    color: "white"
  },

  title: {
    marginBottom: "5px",
    fontSize: "28px",
    fontWeight: "bold"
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
    background: "linear-gradient(to right, #00c6ff, #0072ff)",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "0.3s"
  },

  error: {
    color: "#ff6b6b",
    marginTop: "10px",
    fontSize: "14px"
  },

  hint: {
    marginTop: "15px",
    fontSize: "12px",
    opacity: 0.7
  }
};