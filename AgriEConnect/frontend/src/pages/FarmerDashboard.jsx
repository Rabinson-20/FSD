
import React from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import "../App.css";

function FarmerDashboard() {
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

        <h1>Welcome, {user?.name || "Farmer"}!</h1>

        <p>
          Manage your agricultural products and connect with wholesale buyers.
        </p>

        <div className="dashboard-cards">

          <Link to="/my-products" state={{ user }} className="dashboard-card"
            style={{ textDecoration: "none" }}>
            <h3>🌾 My Products</h3>
            <p>View and manage your products.</p>
          </Link>

          <Link to="/add-product" state={{ user }} className="dashboard-card"
            style={{ textDecoration: "none" }}>
            <h3>➕ Add Product</h3>
            <p>Add your harvested fruits and vegetables.</p>
          </Link>

          <Link to="/market-prices" state={{ user }} className="dashboard-card"
            style={{ textDecoration: "none" }}>
            <h3>📊 Market Prices</h3>
            <p>Check the latest market prices.</p>
          </Link>

          <Link to="/seasonal-crops" state={{ user }} className="dashboard-card"
            style={{ textDecoration: "none" }}>
            <h3>🌱 Seasonal Crops</h3>
            <p>Explore seasonal crop information.</p>
          </Link>

          <Link to="/farmer-offers" state={{ user }} className="dashboard-card"
            style={{ textDecoration: "none" }}>
            <h3>🤝 My Offers</h3>
            <p>Manage buyer offers and negotiations.</p>
          </Link>

          <Link to="/seeds" state={{ user }} className="dashboard-card"
            style={{ textDecoration: "none" }}>
            <h3>🌾 Seeds</h3>
            <p>Explore seed varieties, prices, and seasons.</p>
          </Link>

          <Link to="/farmer-orders" state={{ user }} className="dashboard-card"
            style={{ textDecoration: "none" }}>
            <h3>📦 My Orders</h3>
            <p>View buyer orders and manage order status.</p>
          </Link>

        </div>
      </div>
    </div>
  );
}

export default FarmerDashboard;
