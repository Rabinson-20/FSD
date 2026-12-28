
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../App.css";

function AdminFarmers() {
  const [farmers, setFarmers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    fetchFarmers();
  }, []);

  const fetchFarmers = async () => {
    try {
      const response = await axios.get(
        "http://localhost:8080/api/farmers/all"
      );

      setFarmers(response.data);
    } catch (error) {
      setError("Unable to load farmer details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-content">

      <button onClick={() => navigate("/admin-dashboard")}>
        ← Back to Dashboard
      </button>

      <h1>👨‍🌾 Manage Farmers</h1>
      <p>View all registered farmers on AgriEConnect.</p>

      <h3>Total Registered Farmers: {farmers.length}</h3>

      {loading && <p>Loading farmer details...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && (
        <div className="admin-table-container">

          <table className="admin-table">

            <thead>
              <tr>
                <th>ID</th>
                <th>Full Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>District</th>
                <th>State</th>
                <th>Address</th>
              </tr>
            </thead>

            <tbody>
              {farmers.map((farmer) => (
                <tr key={farmer.id}>
                  <td>{farmer.id}</td>
                  <td>{farmer.fullName}</td>
                  <td>{farmer.email}</td>
                  <td>{farmer.phone}</td>
                  <td>{farmer.district}</td>
                  <td>{farmer.state}</td>
                  <td>{farmer.address}</td>
                </tr>
              ))}
            </tbody>

          </table>

          {farmers.length === 0 && (
            <p>No farmers registered yet.</p>
          )}

        </div>
      )}

    </div>
  );
}

export default AdminFarmers;
