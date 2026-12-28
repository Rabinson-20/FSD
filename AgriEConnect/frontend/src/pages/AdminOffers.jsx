
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./AdminOffers.css";

function AdminOffers() {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchOffers();
  }, []);

  const fetchOffers = async () => {
    try {
      const response = await axios.get(
        "http://localhost:8080/api/offers/all"
      );
      setOffers(response.data);
    } catch (err) {
      setError("Unable to load offers. Please check the backend.");
    } finally {
      setLoading(false);
    }
  };

  const getStatusClass = (status) => {
    switch ((status || "").toUpperCase()) {
      case "ACCEPTED":
        return "offer-accepted";
      case "REJECTED":
        return "offer-rejected";
      case "COUNTERED":
        return "offer-countered";
      case "PENDING":
        return "offer-pending";
      default:
        return "offer-default";
    }
  };

  const formatDate = (date) => {
    if (!date) return "-";
    return new Date(date).toLocaleString("en-IN");
  };

  return (
    <div className="admin-offers-page">
      <header className="admin-offers-header">
        <div>
          <h1>Manage Offers</h1>
          <p>Monitor buyer offers and farmer price negotiations.</p>
        </div>

        <Link to="/admin-dashboard" className="offers-back-button">
          ← Back to Dashboard
        </Link>
      </header>

      <main className="admin-offers-content">
        <div className="offers-stat-card">
          <span className="offers-stat-icon">🤝</span>
          <div>
            <h2>{offers.length}</h2>
            <p>Total Offers</p>
          </div>
        </div>

        <section className="offers-table-section">
          <h2>Buyer Offers & Negotiations</h2>

          {loading && <p>Loading offers...</p>}

          {error && <p className="offers-error">{error}</p>}

          {!loading && !error && offers.length === 0 && (
            <p>No offers have been submitted yet.</p>
          )}

          {!loading && !error && offers.length > 0 && (
            <div className="offers-table-container">
              <table className="offers-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Product</th>
                    <th>Buyer</th>
                    <th>Offer Price</th>
                    <th>Quantity</th>
                    <th>Counter Price</th>
                    <th>Message</th>
                    <th>Status</th>
                    <th>Created Date</th>
                  </tr>
                </thead>

                <tbody>
                  {offers.map((offer) => (
                    <tr key={offer.id}>
                      <td>{offer.id}</td>
                      <td><strong>{offer.productName}</strong></td>
                      <td>{offer.buyerName}</td>
                      <td>₹{offer.offerPrice}</td>
                      <td>{offer.quantity}</td>
                      <td>
                        {offer.counterPrice != null
                          ? `₹${offer.counterPrice}`
                          : "-"}
                      </td>
                      <td>{offer.message || "-"}</td>
                      <td>
                        <span className={`offer-status-badge ${getStatusClass(offer.status)}`}>
                          {offer.status}
                        </span>
                      </td>
                      <td>{formatDate(offer.createdAt)}</td>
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

export default AdminOffers;
