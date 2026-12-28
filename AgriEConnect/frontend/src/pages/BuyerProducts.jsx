
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useLocation, Link } from "react-router-dom";
import "./BuyerProducts.css";

function BuyerProducts() {
  const location = useLocation();
  const user = location.state?.user;

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [offerProduct, setOfferProduct] = useState(null);
  const [offerPrice, setOfferPrice] = useState("");
  const [offerQuantity, setOfferQuantity] = useState("");
  const [message, setMessage] = useState("");

  const [successMessage, setSuccessMessage] = useState("");
  const [offerError, setOfferError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(
          "http://localhost:8080/api/products/all"
        );

        const data = Array.isArray(response.data)
          ? response.data
          : response.data.content || [];

        setProducts(data);
      } catch (err) {
        setError("Unable to load products. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const availableProducts = products.filter(
    (product) =>
      product.stockStatus?.toUpperCase() !== "OUT OF STOCK"
  );

  const handleMakeOffer = (product) => {
    setOfferProduct(product);
    setOfferPrice("");
    setOfferQuantity("");
    setMessage("");
    setSuccessMessage("");
    setOfferError("");
  };

  const handleSubmitOffer = async (e) => {
    e.preventDefault();

    setSuccessMessage("");
    setOfferError("");

    if (!user?.id) {
      setOfferError("Buyer details not found. Please login again.");
      return;
    }

    const offerPriceValue = Number(offerPrice);
    const offerQuantityValue = Number(offerQuantity);

    if (
      !Number.isFinite(offerPriceValue) ||
      !Number.isFinite(offerQuantityValue) ||
      offerPriceValue <= 0 ||
      offerQuantityValue <= 0
    ) {
      setOfferError("Please enter a valid price and quantity.");
      return;
    }

    if (offerQuantityValue > Number(offerProduct.quantity)) {
      setOfferError("Requested quantity exceeds available stock.");
      return;
    }

    try {
      setSubmitting(true);

      const offerData = {
        productId: offerProduct.id,
        buyerId: user.id,
        offerPrice: Number(offerPrice),
        quantity: Number(offerQuantity),
        message: message
      };

      const response = await axios.post(
        "http://localhost:8080/api/offers/create",
        offerData
      );

      if (response.status === 201 || response.status === 200) {
        setSuccessMessage(
          "Offer Submitted Successfully! Your offer has been sent to the farmer."
        );

        setOfferProduct(null);
        setOfferPrice("");
        setOfferQuantity("");
        setMessage("");
      }
    } catch (err) {
      const serverData = err.response?.data;
      const serverMessage =
        typeof serverData === "string"
          ? serverData
          : serverData?.message;

      if (err.response?.status === 401 || err.response?.status === 403) {
        setOfferError("Your session has expired. Please log in again.");
      } else if (!err.response) {
        setOfferError("Unable to connect to the server. Please try again.");
      } else {
        setOfferError(
          serverMessage || "Unable to submit offer. Please try again."
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="buyer-products-page">

      <header className="buyer-products-header">
        <h2>🌱 AgriEConnect</h2>

        <Link
          to="/buyer-dashboard"
          state={{ user }}
          className="back-button"
        >
          Back to Dashboard
        </Link>
      </header>

      <div className="buyer-products-content">

        <h1>Browse Farmer Products</h1>

        <p>
          Explore fresh agricultural products directly from farmers.
        </p>

        {successMessage && (
          <div className="offer-success" role="status">
            ✅ {successMessage}
          </div>
        )}

        {offerError && (
          <div className="offer-error" role="alert">
            ❌ {offerError}
          </div>
        )}

        {loading && <h3>Loading products...</h3>}

        {error && <p className="error-message">{error}</p>}

        {!loading && !error && availableProducts.length === 0 && (
          <p>No available products found.</p>
        )}

        <div className="buyer-product-grid">

          {availableProducts.map((product) => (
            <div className="buyer-product-card" key={product.id}>

              <h3>{product.productName}</h3>

              <p>
                <strong>Category:</strong> {product.category}
              </p>

              <p>
                <strong>Quantity:</strong> {product.quantity} {product.unit}
              </p>

              <p>
                <strong>Expected Price:</strong> ₹
                {product.expectedPrice} / {product.unit}
              </p>

              <p>
                <strong>Harvest Date:</strong> {product.harvestDate}
              </p>

              <p>
                <strong>District:</strong>{" "}
                {product.district || "Not specified"}
              </p>

              <span className="buyer-stock-status">
                {product.stockStatus || "Available"}
              </span>

              <button
                className="make-offer-button"
                onClick={() => handleMakeOffer(product)}
              >
                Make Offer
              </button>

              {offerProduct?.id === product.id && (
                <form
                  className="buyer-offer-form"
                  onSubmit={handleSubmitOffer}
                >

                  <h4>Send Your Price Offer</h4>

                  <label>Offer Price (₹ per {product.unit})</label>

                  <input
                    type="number"
                    min="0.01"
                    step="0.01"
                    value={offerPrice}
                    onChange={(e) => setOfferPrice(e.target.value)}
                    required
                  />

                  <label>Required Quantity ({product.unit})</label>

                  <input
                    type="number"
                    min="1"
                    max={product.quantity}
                    value={offerQuantity}
                    onChange={(e) => setOfferQuantity(e.target.value)}
                    required
                  />

                  <label>Message</label>

                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Enter your message to the farmer"
                  />

                  <button type="submit" disabled={submitting}>
                    {submitting ? "Submitting..." : "Submit Offer"}
                  </button>

                  <button
                    type="button"
                    className="cancel-offer-button"
                    onClick={() => {
                      setOfferProduct(null);
                      setOfferError("");
                    }}
                  >
                    Cancel
                  </button>

                </form>
              )}

            </div>
          ))}

        </div>
      </div>
    </div>
  );
}

export default BuyerProducts;
