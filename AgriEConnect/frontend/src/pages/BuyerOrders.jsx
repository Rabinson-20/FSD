
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useLocation, Link } from "react-router-dom";
import "./BuyerOrders.css";

function BuyerOrders() {
  const location = useLocation();
  const user = location.state?.user;

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      if (!user?.id) {
        setError("Buyer details not found. Please login again.");
        setLoading(false);
        return;
      }

      try {
        const response = await axios.get(
          `http://localhost:8080/api/orders/buyer/${user.id}`
        );

        setOrders(response.data);
      } catch (err) {
        setError("Unable to load orders. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user?.id]);

  const getStatusClass = (status) => {
    return status?.toLowerCase() || "pending";
  };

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

  return (
    <div className="buyer-orders-page">

      <header className="buyer-orders-header">
        <h2>🌱 AgriEConnect</h2>

        <Link
          to="/buyer-dashboard"
          state={{ user }}
          className="buyer-orders-back"
        >
          Back to Dashboard
        </Link>
      </header>

      <div className="buyer-orders-content">

        <h1>📦 My Orders</h1>

        <p>View your purchases and track order progress.</p>

        {loading && <h3>Loading orders...</h3>}

        {error && <p className="buyer-orders-error">{error}</p>}

        {!loading && !error && orders.length === 0 && (
          <p>No orders found. Browse products and place your first order!</p>
        )}

        <div className="buyer-orders-grid">

          {orders.map((order) => (

            <div className="buyer-order-card" key={order.id}>

              <h3>Order #{order.id}</h3>

              <p>
                <strong>Product:</strong> {order.productName}
              </p>

              <p>
                <strong>Farmer ID:</strong> {order.farmerId}
              </p>

              <p>
                <strong>Agreed Price:</strong> ₹{order.agreedPrice} / unit
              </p>

              <p>
                <strong>Quantity:</strong> {order.quantity}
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
                <span className={`buyer-order-status ${getStatusClass(order.status)}`}>
                  {getStatusLabel(order.status)}
                </span>
              </p>

            </div>

          ))}

        </div>
      </div>
    </div>
  );
}

export default BuyerOrders;
