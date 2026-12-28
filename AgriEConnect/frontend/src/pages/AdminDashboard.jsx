
import React from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import "../App.css";

function AdminDashboard() {
  const location = useLocation();
  const navigate = useNavigate();

  const user = location.state?.user;

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const adminModules = [
    {
      title: "Manage Farmers",
      description: "View registered farmers",
      path: "/admin-farmers",
      icon: "👨‍🌾"
    },
    {
      title: "Manage Wholesale Buyers",
      description: "View registered wholesale buyers",
      path: "/admin-buyers",
      icon: "🏪"
    },
    {
      title: "Manage Products",
      description: "View all farmer products",
      path: "/admin-products",
      icon: "🥬"
    },
    {
      title: "Manage Market Prices",
      description: "Add, edit and delete daily market prices",
      path: "/admin-market-prices",
      icon: "💰"
    },
    {
      title: "Manage Seasonal Crops",
      description: "Add and update district-wise crop information",
      path: "/admin-seasonal-crops",
      icon: "🌱"
    },
    {
      title: "Manage Seed Information",
      description: "Add and update seed varieties and details",
      path: "/admin-seeds",
      icon: "🌾"
    },
    {
      title: "Manage Offers",
      description: "Monitor buyer and farmer offers",
      path: "/admin-offers",
      icon: "🤝"
    },
    {
      title: "Manage Orders",
      description: "Monitor marketplace orders",
      path: "/admin-orders",
      icon: "📦"
    }
  ];

  return (
    <div className="admin-dashboard">

      <header className="admin-header">
        <h2>🌱 AgriEConnect Admin</h2>

        <div>
          <span>
            Welcome, {user?.name || "Administrator"}
          </span>

          <button onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>

      <div className="admin-content">

        <h1>Admin Dashboard</h1>

        <p>
          Manage and monitor the AgriEConnect Platform.
        </p>

        <div className="admin-grid">

          {adminModules.map((module, index) => (
            <Link
              to={module.path}
              key={index}
              className="admin-card"
            >
              <h2>{module.icon}</h2>

              <h3>{module.title}</h3>

              <p>{module.description}</p>

              <span>Open →</span>
            </Link>
          ))}

        </div>

      </div>

    </div>
  );
}

export default AdminDashboard;
