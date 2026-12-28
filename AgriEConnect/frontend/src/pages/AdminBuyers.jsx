
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./AdminBuyers.css";

function AdminBuyers() {
  const [buyers, setBuyers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchBuyers();
  }, []);

  const fetchBuyers = async () => {
    try {
      const response = await axios.get(
        "http://localhost:8080/api/buyers/all"
      );
      setBuyers(response.data);
    } catch (err) {
      setError("Unable to load wholesale buyers. Please check the backend.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-buyers-page">
      <header className="admin-buyers-header">
        <div>
          <h1>Manage Wholesale Buyers</h1>
          <p>View and manage registered wholesale buyer details.</p>
        </div>

        <Link to="/admin-dashboard" className="buyers-back-button">
          ← Back to Dashboard
        </Link>
      </header>

      <main className="admin-buyers-content">
        <div className="buyers-stat-card">
          <span className="buyers-stat-icon">🏪</span>
          <div>
            <h2>{buyers.length}</h2>
            <p>Total Wholesale Buyers</p>
          </div>
        </div>

        <section className="buyers-table-section">
          <h2>Registered Buyers</h2>

          {loading && <p className="buyers-message">Loading buyers...</p>}

          {error && <p className="buyers-error">{error}</p>}

          {!loading && !error && buyers.length === 0 && (
            <p className="buyers-message">No wholesale buyers registered yet.</p>
          )}

          {!loading && !error && buyers.length > 0 && (
            <div className="buyers-table-container">
              <table className="buyers-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Full Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Business Name</th>
                    <th>District</th>
                    <th>State</th>
                    <th>Address</th>
                  </tr>
                </thead>

                <tbody>
                  {buyers.map((buyer) => (
                    <tr key={buyer.id}>
                      <td>{buyer.id}</td>
                      <td>{buyer.fullName}</td>
                      <td>{buyer.email}</td>
                      <td>{buyer.phone}</td>
                      <td>{buyer.businessName}</td>
                      <td>{buyer.district}</td>
                      <td>{buyer.state}</td>
                      <td>{buyer.address}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default AdminBuyers;
