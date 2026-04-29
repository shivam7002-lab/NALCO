import React, { useEffect } from "react";
import "../styles/dashboard.css";

function Dashboard() {
  const user = localStorage.getItem("user");

  useEffect(() => {
    // Create particles (converted from your HTML script)
    for (let i = 0; i < 40; i++) {
      const p = document.createElement("div");
      p.className = "particle";

      const colors = ["#00f5ff", "#39ff14", "#ffd700", "#bf00ff"];
      const size = Math.random() * 3 + 1;
      const color = colors[Math.floor(Math.random() * colors.length)];

      p.style.cssText = `
        width:${size}px;
        height:${size}px;
        background:${color};
        left:${Math.random() * 100}%;
        animation-duration:${8 + Math.random() * 12}s;
        animation-delay:${Math.random() * 10}s;
        box-shadow:0 0 ${size * 3}px ${color};
      `;

      document.body.appendChild(p);
    }

    // Clock
    const updateClock = () => {
      const now = new Date();
      const el = document.getElementById("time-display");
      if (el) el.textContent = now.toTimeString().slice(0, 8);
    };

    const clockInterval = setInterval(updateClock, 1000);
    updateClock();

    // Session ID
    const sessionEl = document.getElementById("session-id");
    if (sessionEl) {
      sessionEl.textContent =
        "NX-" + Math.floor(1000 + Math.random() * 9000);
    }

    // Uptime
    let seconds = 0;
    const uptimeInterval = setInterval(() => {
      seconds++;
      const m = String(Math.floor(seconds / 60)).padStart(2, "0");
      const s = String(seconds % 60).padStart(2, "0");

      const uptimeEl = document.getElementById("uptime");
      if (uptimeEl) uptimeEl.textContent = `${m}:${s}`;
    }, 1000);

    return () => {
      clearInterval(clockInterval);
      clearInterval(uptimeInterval);
    };
  }, []);

  return (
    <div className="stage">

      <div className="status-bar">
        <span>
          <span className="status-dot"></span>SYSTEM ONLINE
        </span>
        <span>NEXUS v7.7.41</span>
        <span id="time-display">--:--:--</span>
      </div>

      <div className="arrival-wrap">
        <div className="pre-text">// ACCESS GRANTED //</div>
        <div className="main-title">
          <span className="word-you">YOU </span>
          <span className="word-have">HAVE </span>
          <span className="word-arrived">ARRIVED</span>
          <span className="word-to"> TO </span>
          <span className="word-your">YOUR</span>
          <span className="word-destination">DESTINATION</span>
        </div>
      </div>

      <div className="deco-line">
        <div className="deco-diamond"></div>
        <div className="deco-diamond"></div>
        <div className="deco-diamond"></div>
      </div>

      <div className="greeting">
        WELCOME BACK, <span>{user}</span>. YOUR SIGNAL IS LOCKED.
      </div>

      <div className="stats">
        <div className="stat-card">
          <span className="stat-value" id="session-id">NX-0000</span>
          <span className="stat-label">SESSION ID</span>
        </div>

        <div className="stat-card">
          <span className="stat-value">ACTIVE</span>
          <span className="stat-label">STATUS</span>
        </div>

        <div className="stat-card">
          <span className="stat-value" id="uptime">00:00</span>
          <span className="stat-label">UPTIME</span>
        </div>

        <div className="stat-card">
          <span className="stat-value">∞</span>
          <span className="stat-label">ACCESS LEVEL</span>
        </div>
      </div>

      <button
        className="logout-btn"
        onClick={() => {
          localStorage.removeItem("user");
          window.location.href = "/";
        }}
      >
        TERMINATE SESSION
      </button>

    </div>
  );
}

export default Dashboard;