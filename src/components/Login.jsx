import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    if (!email || !password) {
      alert("Please enter email and password.");
      return;
    }
    onLogin({ email });
    // navigate to dashboard route
    navigate("/dashboard", { replace: true });
  }

  return (
    <div className="login-page" role="main" aria-label="Login page">
      <div className="login-card" role="form" aria-labelledby="login-title">
        <div className="login-left">
          <img src="/Rcc Logo.png" alt="RCC Student Discipline System logo" className="login-logo" />
          <div className="login-title-block">
            <h1 className="login-title">STUDENT</h1>
            <h1 className="login-title">DISCIPLINE</h1>
            <h1 className="login-title">SYSTEM</h1>
          </div>
        </div>
        <div className="login-right">
          <form onSubmit={handleSubmit} className="login-form">
            <label className="input-label" htmlFor="email">Email</label>
            <input id="email" className="text-input" type="email" placeholder="johndoe@gmail.com"
              value={email} onChange={(e) => setEmail(e.target.value)} required />
            <label className="input-label" htmlFor="password">Password</label>
            <input id="password" className="text-input" type="password" placeholder="********"
              value={password} onChange={(e) => setPassword(e.target.value)} required />
            <button className="login-btn" type="submit">Login</button>
          </form>
        </div>
      </div>
    </div>
  );
}
