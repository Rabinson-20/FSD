
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./AdminOrders.css";

function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await axios.get(
        "http://localhost:8080/api/orders/all"
      );
      setOrders(response.data);
    } catch (err) {
      setError("Unable to load orders. Please check the backend.");
    } finally {
      setLoading(false);
    }
  };

  const getStatusClass = (status) => {
    switch ((status || "").toUpperCase()) {
      case "COMPLETED":
        return "order-completed";
      case "CONFIRMED":
        return "order-confirmed";
      case "CANCELLED":
        return "order-cancelled";
      case "PENDING":
        return "order-pending";
      default:
        return "order-default";
    }
  };

  const formatDate = (date) => {
    if (!date) return "-";
    return new Date(date).toLocaleString("en-IN");
  };

  return (
    <div className="admin-orders-page">
      <header className="admin-orders-header">
        <div>
          <h1>Manage Orders</h1>
          <p>Monitor all orders placed between farmers and wholesale buyers.</p>
        </div>

        <Link to="/admin-dashboard" className="orders-back-button">
          ← Back to Dashboard
        </Link>
      </header>

      <main className="admin-orders-content">
        <div className="orders-stat-card">
          <span className="orders-stat-icon">📦</span>
          <div>
            <h2>{orders.length}</h2>
            <p>Total Orders</p>
          </div>
        </div>

        <section className="orders-table-section">
          <h2>All Orders</h2>

          {loading && <p>Loading orders...</p>}

          {error && <p className="orders-error">{error}</p>}

          {!loading && !error && orders.length === 0 && (
            <p>No orders have been created yet.</p>
          )}

          {!loading && !error && orders.length > 0 && (
            <div className="orders-table-container">
              <table className="orders-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Product</th>
                    <th>Buyer</th>
                    <th>Farmer ID</th>
                    <th>Agreed Price</th>
                    <th>Quantity</th>
                    <th>Total Amount</th>
                    <th>Order Date</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id}>
                      <td>{order.id}</td>
                      <td><strong>{order.productName}</strong></td>
                      <td>{order.buyerName}</td>
                      <td>{order.farmerId}</td>
                      <td>₹{order.agreedPrice}</td>
                      <td>{order.quantity}</td>
                      <td><strong>₹{order.totalAmount}</strong></td>
                      <td>{formatDate(order.orderDate)}</td>
                      <td>
                        <span className={`order-status-badge ${getStatusClass(order.status)}`}>
                          {order.status}
                        </span>
                      </td>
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

export default AdminOrders;
