
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useLocation, Link } from "react-router-dom";
import "./FarmerOrders.css";

function FarmerOrders() {
  const location = useLocation();
  const user = location.state?.user;

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState("");
  const [processingId, setProcessingId] = useState(null);

  const getStatusLabel = (status) => {
    switch (status?.toUpperCase()) {
      case "PENDING":
        return "Pending Confirmation";
      case "CONFIRMED":
        return "Confirmed";
      case "COMPLETED":
        return "Completed";
      case "CANCELLED":
        return "Cancelled";
      default:
        return status || "Pending";
    }
  };

  const fetchOrders = async () => {
    if (!user?.id) {
      setError("Farmer details not found. Please login again.");
      setLoading(false);
      return;
    }

    try {
      setError("");

      const response = await axios.get(
        `http://localhost:8080/api/orders/farmer/${user.id}`
      );

      setOrders(response.data);
    } catch (err) {
      setError("Unable to load farmer orders. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [user?.id]);

  const updateStatus = async (orderId, status) => {
    try {
      setProcessingId(orderId);
      setFeedback("");

      await axios.put(
        `http://localhost:8080/api/orders/status/${orderId}?status=${status}`
      );

      setFeedback(
        status === "CONFIRMED"
          ? "Order confirmed successfully. It can now be marked complete."
          : "Order completed successfully!"
      );

      await fetchOrders();

    } catch (err) {
      setFeedback(
        typeof err.response?.data === "string"
          ? err.response.data
          : "Unable to update order status."
      );
    } finally {
      setProcessingId(null);
    }
  };

  return (
    <div className="farmer-orders-page">

      <header className="farmer-orders-header">
        <h2>🌱 AgriEConnect</h2>

        <Link
          to="/farmer-dashboard"
          state={{ user }}
          className="farmer-orders-back"
        >
          Back to Dashboard
        </Link>
      </header>

      <div className="farmer-orders-content">

        <h1>📦 My Orders</h1>

        <p>View wholesale buyer orders and manage their progress.</p>

        {feedback && (
          <div className="farmer-orders-feedback">
            {feedback}
          </div>
        )}

        {loading && <h3>Loading orders...</h3>}

        {error && (
          <p className="farmer-orders-error">{error}</p>
        )}

        {!loading && !error && orders.length === 0 && (
          <p>No orders received yet.</p>
        )}

        <div className="farmer-orders-grid">

          {orders.map((order) => (

            <div className="farmer-order-card" key={order.id}>

              <h3>Order #{order.id}</h3>

              <p>
                <strong>Product:</strong> {order.productName}
              </p>

              <p>
                <strong>Buyer:</strong> {order.buyerName}
              </p>

              <p>
                <strong>Quantity:</strong> {order.quantity}
              </p>

              <p>
                <strong>Agreed Price:</strong> ₹{order.agreedPrice}
              </p>

              <p>
                <strong>Total Amount:</strong> ₹{order.totalAmount}
              </p>

              <p>
                <strong>Order Date:</strong>{" "}
                {order.orderDate
                  ? new Date(order.orderDate).toLocaleDateString()
                  : "Not available"}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                <span className={`farmer-order-status ${order.status?.toLowerCase()}`}>
                  {getStatusLabel(order.status)}
                </span>
              </p>

              {order.status === "PENDING" && (
                <button
                  className="farmer-confirm-button"
                  onClick={() => updateStatus(order.id, "CONFIRMED")}
                  disabled={processingId === order.id}
                >
                  {processingId === order.id
                    ? "Processing..."
                    : "Confirm Order"}
                </button>
              )}

              {order.status === "CONFIRMED" && (
                <button
                  className="farmer-complete-button"
                  onClick={() => updateStatus(order.id, "COMPLETED")}
                  disabled={processingId === order.id}
                >
                  {processingId === order.id
                    ? "Processing..."
                    : "Complete Order"}
                </button>
              )}

            </div>

          ))}

        </div>
      </div>
    </div>
  );
}

export default FarmerOrders;
