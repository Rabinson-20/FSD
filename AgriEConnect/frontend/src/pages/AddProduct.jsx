
import React, { useState } from "react";
import axios from "axios";
import { useLocation, useNavigate, Link } from "react-router-dom";
import "./AddProduct.css";

function AddProduct() {
  const location = useLocation();
  const navigate = useNavigate();

  const user = location.state?.user;

  const [product, setProduct] = useState({
    productName: "",
    category: "Vegetable",
    quantity: "",
    unit: "kg",
    expectedPrice: "",
    harvestDate: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!user?.id) {
      setMessage("Farmer details not found. Please login again.");
      return;
    }

    try {
      await axios.post(
        `http://localhost:8080/api/products/add/${user.id}`,
        {
          ...product,
          quantity: Number(product.quantity),
          expectedPrice: Number(product.expectedPrice)
        }
      );

      alert("Product added successfully!");

      navigate("/farmer-dashboard", {
        state: { user: user }
      });

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Unable to add product. Please check your details."
      );
    }
  };

  return (
    <div className="add-product-page">

      <div className="add-product-card">

        <h2>🌱 Add New Product</h2>
        <p>Enter your harvested product details.</p>

        <form onSubmit={handleSubmit}>

          <label>Product Name</label>
          <input
            type="text"
            name="productName"
            placeholder="Example: Tomato"
            value={product.productName}
            onChange={handleChange}
            required
          />

          <label>Category</label>
          <select
            name="category"
            value={product.category}
            onChange={handleChange}
          >
            <option value="Vegetable">Vegetable</option>
            <option value="Fruit">Fruit</option>
          </select>

          <label>Quantity</label>
          <input
            type="number"
            name="quantity"
            placeholder="Enter quantity"
            min="0.01"
            step="0.01"
            value={product.quantity}
            onChange={handleChange}
            required
          />

          <label>Unit</label>
          <select
            name="unit"
            value={product.unit}
            onChange={handleChange}
          >
            <option value="kg">Kilogram (kg)</option>
            <option value="ton">Ton</option>
            <option value="bag">Bag</option>
          </select>

          <label>Expected Price (₹ per unit)</label>
          <input
            type="number"
            name="expectedPrice"
            placeholder="Enter price"
            min="0.01"
            step="0.01"
            value={product.expectedPrice}
            onChange={handleChange}
            required
          />

          <label>Harvest Date</label>
          <input
            type="date"
            name="harvestDate"
            value={product.harvestDate}
            onChange={handleChange}
            required
          />

          <button type="submit">
            Add Product
          </button>

        </form>

        {message && <p>{message}</p>}

        <Link
          to="/farmer-dashboard"
          state={{ user: user }}
        >
          Back to Dashboard
        </Link>

      </div>
    </div>
  );
}

export default AddProduct;
