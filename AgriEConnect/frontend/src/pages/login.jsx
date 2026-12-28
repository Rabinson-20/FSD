
import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "../App.css";

function Login() {
  const navigate = useNavigate();

  const [role, setRole] = useState("Farmer");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const response = await axios.post(
        "http://localhost:8080/api/auth/login",
        {
          email,
          password,
          role
        }
      );

      // Save JWT token for authenticated API requests
      localStorage.setItem("token", response.data.token);

      if (role === "Farmer") {
        navigate("/farmer-dashboard", {
          state: { user: response.data }
        });
      } else if (role === "Wholesale Buyer") {
        navigate("/buyer-dashboard", {
          state: { user: response.data }
        });
      } else if (role === "Admin") {
        navigate("/admin-dashboard", {
          state: { user: response.data }
        });
      }

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Login failed. Please check your email and password."
      );
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">

        <h2>🌱 AgriEConnect</h2>
        <h3>Welcome Back!</h3>
        <p>Login to your account</p>

        <form onSubmit={handleLogin}>

          <label>Select Your Role</label>

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="Farmer">Farmer</option>
            <option value="Wholesale Buyer">Wholesale Buyer</option>
            <option value="Admin">Admin</option>
          </select>

          <label>Email Address</label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="login-submit">
            Login as {role}
          </button>

        </form>

        {message && (
          <p className="login-message">{message}</p>
        )}

        {role !== "Admin" && (
          <p className="login-register">
            Don't have an account? <Link to="/register">Register</Link>
          </p>
        )}

        <Link to="/">Back to Home</Link>

      </div>
    </div>
  );
}

export default Login;
