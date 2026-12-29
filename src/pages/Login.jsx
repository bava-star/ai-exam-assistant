// src/pages/Login.jsx
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    localStorage.setItem("user", email);
    alert("Login Successful! 🎉");
    navigate("/");
  };

  return (
    <div className="auth-container">
      <form className="auth-box" onSubmit={handleLogin}>
        <h2>Login to EduAI</h2>
        <input type="email" placeholder="Student Email" required onChange={(e) => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" required />
        <button type="submit">Login</button>
        <p>New student? <Link to="/register">Register here</Link></p>
      </form>
    </div>
  );
}