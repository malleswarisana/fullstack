import React, { useState } from "react";
import "./Login.css";

function Login() {
  const [role, setRole] = useState("Survivor");

  return (
    <div className="page">
      <div className="card">
        <div className="icon">🛡️</div>

        <h2>SafeSupport</h2>
        <p className="subtitle">You Are Not Alone</p>

        <label>Email</label>
        <input type="email" placeholder="your.email@example.com" />

        <label>Password</label>
        <input type="password" placeholder="••••••••" />

        <label>Select Role</label>
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option>Survivor</option>
          <option>Admin</option>
          <option>Counsellor</option>
          <option>Legal Advisor</option>
        </select>

        <button className="login-btn">Login</button>

        <button className="sos-btn">🚨 Emergency SOS</button>
      </div>
    </div>
  );
}

export default Login;