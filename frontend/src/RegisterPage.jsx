import { useState } from "react";
import axios from "axios";
import "./RegisterPage.css";

function RegisterPage({ onBackToLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [message, setMessage] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage("");

    // basic check before sending to backend
    if (!email || !password) {
      setMessage("❌ Email and password required");
      return;
    }

    if (password !== confirm) {
      setMessage("❌ Passwords do not match");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/auth/register", {
        email,
        password,
      });

      setMessage("✅ " + res.data.message);
    } catch (err) {
      if (err.response && err.response.data && err.response.data.message) {
        setMessage("❌ " + err.response.data.message);
      } else {
        setMessage("❌ Something went wrong");
      }
    }
  };

  return (
    <div className="page-wrapper">
      <div className="register-card">
        <div className="card-header">
          <div className="logo-badge">app</div>
          <h2 className="title-text">Create account</h2>
          <p className="subtitle-text">Join us in a few seconds</p>
        </div>

        <form className="form-area">
          <input
            className="input-field"
            type="email"
            placeholder="Email (example@mail.com)"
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

          <input
            className="input-field"
            type="password"
            placeholder="Confirm password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
          />

          <button className="btn-primary" onClick={handleRegister}>
            Create Account
          </button>

          <button
            type="button"
            className="btn-secondary"
            onClick={onBackToLogin}
          >
            Back to Login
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

export default RegisterPage;
