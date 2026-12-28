
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./AdminProducts.css";

function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await axios.get(
        "http://localhost:8080/api/products/all"
      );
      setProducts(response.data);
    } catch (err) {
      setError("Unable to load products. Please check the backend.");
    } finally {
      setLoading(false);
    }
  };

  const getStockClass = (status) => {
    const value = (status || "").toLowerCase().replace(/\s+/g, "-");

    if (value === "available") return "stock-available";
    if (value === "limited-stock") return "stock-limited";
    if (value === "out-of-stock") return "stock-out";

    return "stock-default";
  };

  return (
    <div className="admin-products-page">
      <header className="admin-products-header">
        <div>
          <h1>Manage Products</h1>
          <p>View all products listed by registered farmers.</p>
        </div>

        <Link to="/admin-dashboard" className="products-back-button">
          ← Back to Dashboard
        </Link>
      </header>

      <main className="admin-products-content">
        <div className="products-stat-card">
          <span className="products-stat-icon">🌾</span>
          <div>
            <h2>{products.length}</h2>
            <p>Total Listed Products</p>
          </div>
        </div>

        <section className="products-table-section">
          <h2>Farmer Product Listings</h2>

          {loading && <p>Loading products...</p>}

          {error && <p className="products-error">{error}</p>}

          {!loading && !error && products.length === 0 && (
            <p>No products have been listed yet.</p>
          )}

          {!loading && !error && products.length > 0 && (
            <div className="products-table-container">
              <table className="products-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Product</th>
                    <th>Category</th>
                    <th>Farmer</th>
                    <th>Quantity</th>
                    <th>Expected Price</th>
                    <th>Harvest Date</th>
                    <th>District</th>
                    <th>State</th>
                    <th>Stock Status</th>
                  </tr>
                </thead>

                <tbody>
                  {products.map((product) => (
                    <tr key={product.id}>
                      <td>{product.id}</td>
                      <td><strong>{product.productName}</strong></td>
                      <td>{product.category || "-"}</td>
                      <td>{product.farmerName}</td>
                      <td>{product.quantity} {product.unit}</td>
                      <td>₹{product.expectedPrice} / {product.unit}</td>
                      <td>{product.harvestDate || "-"}</td>
                      <td>{product.district}</td>
                      <td>{product.state}</td>
                      <td>
                        <span className={`product-stock-badge ${getStockClass(product.stockStatus)}`}>
                          {product.stockStatus}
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

export default AdminProducts;