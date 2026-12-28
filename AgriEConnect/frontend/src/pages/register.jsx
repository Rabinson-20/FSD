
import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "../App.css";

function Register() {
  const [role, setRole] = useState("Farmer");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: "", text: "" });

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    businessName: "",
    district: "",
    state: "",
    address: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setFeedback({ type: "", text: "" });

    const requiredText = [
      formData.fullName,
      formData.email,
      formData.phone,
      formData.district,
      formData.state,
      formData.address,
      formData.password
    ].every((value) => value.trim());

    if (!requiredText ||
        (role === "Wholesale Buyer" && !formData.businessName.trim())) {
      setFeedback({
        type: "error",
        text: "Please fill in every required field."
      });
      return;
    }

    if (formData.password.length < 6) {
      setFeedback({
        type: "error",
        text: "Password must contain at least 6 characters."
      });
      return;
    }

    try {
      setSubmitting(true);
      let response;

      if (role === "Farmer") {
        const farmerData = {
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          password: formData.password,
          district: formData.district,
          state: formData.state,
          address: formData.address
        };

        response = await axios.post(
          "http://localhost:8080/api/farmers/register",
          farmerData
        );

      } else {
        const buyerData = {
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          password: formData.password,
          businessName: formData.businessName,
          district: formData.district,
          state: formData.state,
          address: formData.address
        };

        response = await axios.post(
          "http://localhost:8080/api/buyers/register",
          buyerData
        );
      }

      setFeedback({
        type: "success",
        text: `${role} registration successful! You can now login.`
      });

      setFormData({
        fullName: "",
        email: "",
        phone: "",
        password: "",
        businessName: "",
        district: "",
        state: "",
        address: ""
      });

    } catch (error) {
      console.error("Registration Error:", error);

      const errorMessage =
        typeof error.response?.data === "string"
          ? error.response.data
          : error.response?.data?.message ||
            (!error.response
              ? "Cannot connect to the server. Please try again."
              : "Registration failed. Please check your details.");

      setFeedback({ type: "error", text: errorMessage });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">

        <h2>🌱 AgriEConnect</h2>
        <h3>Create Your Account</h3>
        <p>Join our agricultural marketplace</p>

        <form onSubmit={handleRegister}>

          <label>Select Your Role</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="Farmer">Farmer</option>
            <option value="Wholesale Buyer">Wholesale Buyer</option>
          </select>

          <label>Full Name</label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Enter your full name"
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />

          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter your phone number"
            required
          />

          {role === "Wholesale Buyer" && (
            <>
              <label>Business Name</label>
              <input
                type="text"
                name="businessName"
                value={formData.businessName}
                onChange={handleChange}
                placeholder="Enter your business name"
                required
              />
            </>
          )}

          <label>District</label>
          <input
            type="text"
            name="district"
            value={formData.district}
            onChange={handleChange}
            placeholder="Enter your district"
            required
          />

          <label>State</label>
          <input
            type="text"
            name="state"
            value={formData.state}
            onChange={handleChange}
            placeholder="Enter your state"
            required
          />

          <label>Address</label>
          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Enter your address"
            required
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Create a password"
            required
          />

          <button
            type="submit"
            className="login-submit"
            disabled={submitting}
          >
            {submitting ? "Registering..." : `Register as ${role}`}
          </button>

        </form>

        {feedback.text && (
          <p
            className={`registration-feedback ${feedback.type}`}
            role={feedback.type === "error" ? "alert" : "status"}
          >
            {feedback.text}
          </p>
        )}

        <p className="login-register">
          Already have an account? <Link to="/login">Login</Link>
        </p>

        <Link to="/">Back to Home</Link>

      </div>
    </div>
  );
}

export default Register;
