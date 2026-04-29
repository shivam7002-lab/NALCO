import React, { useState } from "react";
import axios from "axios";
import "../styles/register.css";

function Register() {
  const [data, setData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleRegister = async () => {
    try {
      const res = await axios.post(
        "http://localhost:8000/api/register",
        new URLSearchParams(data)
      );

      alert(res.data.message);
      window.location.href = "/";

    } catch (err) {
      alert(err.response?.data?.error || "Registration failed");
    }
  };

  return (
    <div className="terminal">

      <div className="header">
        <div className="sys-id">SYS-ID: NX-7741 // NEW ENTITY</div>
        <h1>REGISTER</h1>
        <div className="tagline">CREATE YOUR DIGITAL IDENTITY</div>
      </div>

      <hr className="divider" />

      <div className="field-group">
        <label>// IDENTIFIER</label>
        <div className="input-wrap">
          <input
            type="text"
            placeholder="choose username"
            onChange={(e) =>
              setData({ ...data, username: e.target.value })
            }
          />
        </div>
      </div>

      <div className="field-group">
        <label>// CONTACT NODE</label>
        <div className="input-wrap">
          <input
            type="email"
            placeholder="enter email address"
            onChange={(e) =>
              setData({ ...data, email: e.target.value })
            }
          />
        </div>
      </div>

      <div className="field-group">
        <label>// CIPHER KEY</label>
        <div className="input-wrap">
          <input
            type="password"
            placeholder="create password"
            onChange={(e) =>
              setData({ ...data, password: e.target.value })
            }
          />
        </div>
      </div>

      <button className="btn" onClick={handleRegister}>
        <span>REGISTER IDENTITY</span>
      </button>

      <div className="footer-links">
        ALREADY EXISTS? <a href="/">ACCESS TERMINAL</a>
      </div>

    </div>
  );
}

export default Register;