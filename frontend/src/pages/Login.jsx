import React, { useState } from "react";
import axios from "axios";
import "../styles/login.css";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        "http://localhost:8000/api/login",
        new URLSearchParams({
          username,
          password,
        })
      );

      alert(res.data.message);

      localStorage.setItem("user", res.data.username);
      window.location.href = "/dashboard";

    } catch (err) {
      alert(err.response?.data?.error || "Login failed");
    }
  };

  return (
  <div className="terminal">

    <div className="header">
      <div className="sys-id">SYS-ID: NX-7741 // SECURE TERMINAL</div>
      <h1>
        <span className="glitch" data-text="NEXUS">NEXUS</span>
      </h1>
      <div className="tagline">AUTHENTICATE TO PROCEED</div>
    </div>

    <hr className="divider" />

    <div className="field-group">
      <label>// IDENTIFIER</label>
      <div className="input-wrap">
        <input
          type="text"
          placeholder="enter username"
          onChange={(e) => setUsername(e.target.value)}
        />
      </div>
    </div>

    <div className="field-group">
      <label>// CIPHER KEY</label>
      <div className="input-wrap">
        <input
          type="password"
          placeholder="enter password"
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
    </div>

    <button className="btn" onClick={handleLogin}>
      <span>INITIATE ACCESS</span>
    </button>

    <div className="footer-links">
      NEW ENTITY? <a href="/register">REGISTER IDENTITY</a>
    </div>

  </div>

  );
}

export default Login;