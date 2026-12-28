
import React from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import "../App.css";

function WholesaleBuyerDashboard() {
  const location = useLocation();
  const navigate = useNavigate();

  const user = location.state?.user;

  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <div className="farmer-dashboard">

      <header>
        <h2>🌱 AgriEConnect</h2>
        <button onClick={handleLogout}>Logout</button>
      </header>

      <div className="dashboard-content">

        <h1>Welcome, {user?.name || "Wholesale Buyer"}!</h1>

        <p>
          Explore agricultural products and connect directly with farmers.
        </p>

        <div className="dashboard-cards">

          <Link
            to="/buyer-products"
            state={{ user }}
            className="dashboard-card"
            style={{ textDecoration: "none" }}
          >
            <h3>🛒 Browse Products</h3>
            <p>Explore fruits and vegetables listed by farmers.</p>
          </Link>

          <Link
            to="/market-prices"
            state={{ user }}
            className="dashboard-card"
            style={{ textDecoration: "none" }}
          >
            <h3>📊 Market Prices</h3>
            <p>Compare agricultural market prices.</p>
          </Link>

          <Link
            to="/buyer-offers"
            state={{ user }}
            className="dashboard-card"
            style={{ textDecoration: "none" }}
          >
            <h3>🤝 My Offers</h3>
            <p>View offers and respond to farmer counter-offers.</p>
          </Link>

          <Link
            to="/buyer-orders"
            state={{ user }}
            className="dashboard-card"
            style={{ textDecoration: "none" }}
          >
            <h3>📦 My Orders</h3>
            <p>View your purchases and track order status.</p>
          </Link>

        </div>
      </div>
    </div>
  );
}

export default WholesaleBuyerDashboard;
