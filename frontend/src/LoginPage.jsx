import { useState } from "react";
import axios from "axios";
import "./LoginPage.css";

function LoginPage({ onCreateAccountClick }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });
      setMessage("✅ Login success! Token: " + res.data.token);
    } catch (err) {
      if (err.response && err.response.data && err.response.data.message) {
        setMessage("❌ " + err.response.data.message);
      } else {
        setMessage("❌ Something went wrong");
      }
    }
  };

  const handleRegisterHere = (e) => {
    e.preventDefault();
    if (onCreateAccountClick) onCreateAccountClick();
  };

  return (
    <div className="page-wrapper">
      <div className="login-card">
        <div className="card-header">
          <div className="logo-badge">app</div>
          <h2 className="title-text">Welcome 👋</h2>
          <p className="subtitle-text">Login to continue</p>
        </div>

        <form className="form-area">
          <input
            className="input-field"
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            className="input-field"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="btn-primary" onClick={handleLogin}>
            Sign In
          </button>

          <button className="btn-secondary" onClick={handleRegisterHere}>
            Create New Account
          </button>
        </form>

        {message && (
          <div
            className={
              "status-box " +
              (message.startsWith("✅") ? "status-success" : "status-error")
            }
          >
            {message}
          </div>
        )}
      </div>
    </div>
  );
}

export default LoginPage;
