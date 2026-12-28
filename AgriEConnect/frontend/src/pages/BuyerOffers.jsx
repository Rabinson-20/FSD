
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useLocation, Link } from "react-router-dom";
import "./BuyerOffers.css";

function BuyerOffers() {
  const location = useLocation();
  const user = location.state?.user;

  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState("");
  const [processingId, setProcessingId] = useState(null);

  // Fetch buyer offers
  const fetchOffers = async () => {
    setError("");

    try {
      const response = await axios.get(
        `http://localhost:8080/api/offers/buyer/${user.id}`
      );

      setOffers(response.data);
    } catch (err) {
      setError("Unable to load your offers. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.id) {
      fetchOffers();
    } else {
      setError("Buyer details not found. Please login again.");
      setLoading(false);
    }
  }, [user?.id]);

  // Accept or reject farmer's counter-offer
  const respondToOffer = async (offerId, status) => {
    try {
      setProcessingId(offerId);
      setFeedback("");

      await axios.put(
        `http://localhost:8080/api/offers/respond-counter/${offerId}?status=${status}`
      );

      setFeedback(
        status === "ACCEPTED"
          ? "Counter-offer accepted successfully!"
          : "Counter-offer rejected successfully!"
      );

      await fetchOffers();

    } catch (err) {
      setFeedback(
        typeof err.response?.data === "string"
          ? err.response.data
          : "Unable to update offer. Please try again."
      );
    } finally {
      setProcessingId(null);
    }
  };

  return (
    <div className="buyer-offers-page">

      <header className="buyer-offers-header">
        <h2>🌱 AgriEConnect</h2>

        <Link
          to="/buyer-dashboard"
          state={{ user }}
          className="back-button"
        >
          Back to Dashboard
        </Link>
      </header>

      <div className="buyer-offers-content">

        <h1>🤝 My Offers</h1>

        <p>
          View your submitted offers and respond to farmer counter-prices.
        </p>

        {feedback && (
          <div className="buyer-offer-feedback" role="status">
            {feedback}
          </div>
        )}

        {loading && <h3>Loading your offers...</h3>}

        {error && (
          <p className="buyer-offer-error" role="alert">
            {error}
          </p>
        )}

        {!loading && !error && offers.length === 0 && (
          <p>No offers found. Browse products to make your first offer!</p>
        )}

        <div className="buyer-offers-grid">

          {offers.map((offer) => (

            <div className="buyer-offer-card" key={offer.id}>

              <h3>Offer #{offer.id}</h3>

              <p>
                <strong>Product:</strong>{" "}
                {offer.productName || "Product"}
              </p>

              <p>
                <strong>Your Offer:</strong> ₹{offer.offerPrice}
              </p>

              <p>
                <strong>Farmer Counter Price:</strong>{" "}
                {offer.counterPrice != null
                  ? `₹${offer.counterPrice}`
                  : "Not offered yet"}
              </p>

              <p>
                <strong>Quantity:</strong> {offer.quantity}
              </p>

              <p>
                <strong>Message:</strong>{" "}
                {offer.message || "No message"}
              </p>

              <p>
                <strong>Date:</strong>{" "}
                {offer.createdAt
                  ? new Date(offer.createdAt).toLocaleDateString()
                  : "Not available"}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                <span className="buyer-offer-status">
                  {offer.status}
                </span>
              </p>

              {offer.counterPrice != null &&
                offer.status?.toUpperCase() === "COUNTERED" && (

                  <div className="buyer-counter-actions">

                    <h4>Farmer has sent a counter-offer!</h4>

                    <button
                      onClick={() =>
                        respondToOffer(offer.id, "ACCEPTED")
                      }
                      disabled={processingId === offer.id}
                    >
                      {processingId === offer.id
                        ? "Processing..."
                        : "Accept Counter Offer"}
                    </button>

                    <button
                      className="buyer-reject-button"
                      onClick={() =>
                        respondToOffer(offer.id, "REJECTED")
                      }
                      disabled={processingId === offer.id}
                    >
                      {processingId === offer.id
                        ? "Processing..."
                        : "Reject Counter Offer"}
                    </button>

                  </div>
                )}

            </div>
          ))}

        </div>

      </div>
    </div>
  );
}

export default BuyerOffers;
