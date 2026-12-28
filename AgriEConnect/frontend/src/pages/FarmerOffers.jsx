
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useLocation, Link } from "react-router-dom";
import "./FarmerOffers.css";

function FarmerOffers() {
  const location = useLocation();
  const user = location.state?.user;

  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [counterPrices, setCounterPrices] = useState({});
  const [message, setMessage] = useState("");

  const fetchOffers = async () => {
    if (!user?.id) {
      setError("Farmer details not found. Please login again.");
      setLoading(false);
      return;
    }

    try {
      const response = await axios.get(
        `http://localhost:8080/api/offers/farmer/${user.id}`
      );

      setOffers(response.data);
      setError("");
    } catch (err) {
      setError("Unable to load offers. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOffers();
  }, [user?.id]);

  const updateStatus = async (offerId, status) => {
    try {
      await axios.put(
        `http://localhost:8080/api/offers/status/${offerId}`,
        null,
        { params: { status } }
      );

      setMessage(
        status === "ACCEPTED"
          ? "Offer accepted and order created successfully!"
          : `Offer ${status.toLowerCase()} successfully!`
      );
      await fetchOffers();
    } catch (err) {
      setMessage("Unable to update offer. Please try again.");
    }
  };

  const makeCounterOffer = async (offerId) => {
    const price = Number(counterPrices[offerId]);

    if (!price || price <= 0) {
      setMessage("Please enter a valid counter-offer price.");
      return;
    }

    try {
      await axios.put(
        `http://localhost:8080/api/offers/counter/${offerId}`,
        null,
        { params: { counterPrice: price } }
      );

      setMessage("Counter-offer submitted successfully!");
      setCounterPrices((previous) => ({
        ...previous,
        [offerId]: ""
      }));

      fetchOffers();
    } catch (err) {
      setMessage("Unable to submit counter-offer.");
    }
  };

  return (
    <div className="farmer-offers-page">
      <header className="farmer-offers-header">
        <h2>🌱 AgriEConnect</h2>

        <Link
          to="/farmer-dashboard"
          state={{ user }}
          className="offers-back-button"
        >
          Back to Dashboard
        </Link>
      </header>

      <main className="farmer-offers-content">
        <h1>My Buyer Offers</h1>
        <p>View and manage offers received from wholesale buyers.</p>

        {message && <p className="offers-message">{message}</p>}

        {loading && <h3>Loading offers...</h3>}

        {error && <p className="offers-error">{error}</p>}

        {!loading && !error && offers.length === 0 && (
          <p>No offers received yet.</p>
        )}

        <div className="farmer-offers-grid">
          {offers.map((offer) => (
            <div className="farmer-offer-card" key={offer.id}>
              <h3>
                {offer.product?.productName || "Agricultural Product"}
              </h3>

              <p>
                <strong>Buyer:</strong>{" "}
                {offer.buyer?.name || "Wholesale Buyer"}
              </p>

              <p>
                <strong>Offered Price:</strong> ₹{offer.offerPrice}
              </p>

              <p>
                <strong>Quantity:</strong> {offer.quantity}
              </p>

              <p>
                <strong>Message:</strong> {offer.message || "No message"}
              </p>

              {offer.counterPrice != null && (
                <p>
                  <strong>Counter Price:</strong> ₹{offer.counterPrice}
                </p>
              )}

              <p>
                <strong>Status:</strong>{" "}
                <span className="offer-status">{offer.status}</span>
              </p>

              {offer.status?.toUpperCase() === "PENDING" && (
                <div className="offer-actions">
                  <button
                    className="accept-offer-button"
                    onClick={() => updateStatus(offer.id, "ACCEPTED")}
                  >
                    Accept
                  </button>

                  <button
                    className="reject-offer-button"
                    onClick={() => updateStatus(offer.id, "REJECTED")}
                  >
                    Reject
                  </button>

                  <div className="counter-offer-section">
                    <label>Counter Price (₹)</label>

                    <input
                      type="number"
                      min="0.01"
                      step="0.01"
                      value={counterPrices[offer.id] || ""}
                      onChange={(e) =>
                        setCounterPrices((previous) => ({
                          ...previous,
                          [offer.id]: e.target.value
                        }))
                      }
                      placeholder="Enter your price"
                    />

                    <button
                      className="counter-offer-button"
                      onClick={() => makeCounterOffer(offer.id)}
                    >
                      Send Counter Offer
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default FarmerOffers;
