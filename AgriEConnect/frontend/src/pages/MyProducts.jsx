
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useLocation, Link } from "react-router-dom";
import "./MyProducts.css";

function MyProducts() {
  const location = useLocation();
  const user = location.state?.user;

  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState("Loading products...");
  const [updatingId, setUpdatingId] = useState(null);

  const fetchProducts = async () => {
    if (!user?.id) {
      setMessage("Farmer details not found. Please login again.");
      return;
    }

    try {
      const response = await axios.get(
        `http://localhost:8080/api/products/farmer/${user.id}`
      );

      setProducts(response.data);

      setMessage(
        response.data.length === 0
          ? "You have not added any products yet."
          : ""
      );
    } catch (error) {
      setMessage("Unable to load products. Please try again.");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [user]);

  const handleStockUpdate = async (productId, newStatus) => {
    setUpdatingId(productId);
    setMessage("");

    try {
      await axios.put(
        `http://localhost:8080/api/products/update-stock/${productId}`,
        null,
        {
          params: {
            status: newStatus
          }
        }
      );

      setProducts((previousProducts) =>
        previousProducts.map((product) =>
          product.id === productId
            ? { ...product, stockStatus: newStatus }
            : product
        )
      );

      setMessage("Stock status updated successfully!");
    } catch (error) {
      setMessage("Unable to update stock status. Please try again.");
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="my-products-page">
      <div className="my-products-container">

        <h1>🌾 My Products</h1>
        <p>View and manage your agricultural products.</p>

        <Link
          to="/add-product"
          state={{ user }}
          className="add-new-product"
        >
          + Add New Product
        </Link>

        {message && (
          <p className="product-message">{message}</p>
        )}

        <div className="products-grid">

          {products.map((product) => (
            <div className="product-card" key={product.id}>

              <h3>{product.productName}</h3>

              <p>Category: {product.category}</p>

              <p>
                Quantity: {product.quantity} {product.unit}
              </p>

              <p>Expected Price: ₹{product.expectedPrice}</p>

              <p>Harvest Date: {product.harvestDate}</p>

              <p>District: {product.district || "Not specified"}</p>

              <p>
                Current Status: {product.stockStatus || "Available"}
              </p>

              <label>Update Stock Status</label>

              <select
                value={product.stockStatus || "Available"}
                onChange={(e) =>
                  handleStockUpdate(product.id, e.target.value)
                }
                disabled={updatingId === product.id}
              >
                <option value="Available">Available</option>
                <option value="Limited Stock">Limited Stock</option>
                <option value="Out of Stock">Out of Stock</option>
              </select>

              {updatingId === product.id && (
                <p>Updating...</p>
              )}

            </div>
          ))}

        </div>

        <Link
          to="/farmer-dashboard"
          state={{ user }}
          className="back-dashboard"
        >
          ← Back to Dashboard
        </Link>

      </div>
    </div>
  );
}

export default MyProducts;
