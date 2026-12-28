
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./AdminMarketPrices.css";

const initialForm = {
  productName: "",
  marketName: "",
  district: "",
  state: "Tamil Nadu",
  marketPrice: "",
  unit: "kg",
  marketDate: new Date().toISOString().split("T")[0],
  source: ""
};

function AdminMarketPrices() {
  const [prices, setPrices] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [editId, setEditId] = useState(null);

  const fetchPrices = async () => {
    try {
      const response = await axios.get(
        "http://localhost:8080/api/market-prices/all"
      );
      setPrices(response.data);
      setError("");
    } catch (err) {
      setError("Unable to load market prices.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPrices();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    const data = {
      ...form,
      marketPrice: Number(form.marketPrice)
    };

    try {
      if (editId !== null) {
        await axios.put(
          `http://localhost:8080/api/market-prices/${editId}`,
          data
        );
        setMessage("Market price updated successfully!");
      } else {
        await axios.post(
          "http://localhost:8080/api/market-prices/add",
          data
        );
        setMessage("Market price added successfully!");
      }

      setForm(initialForm);
      setEditId(null);
      await fetchPrices();

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to save market price. Check the details."
      );
    }
  };

  const handleEdit = (item) => {
    setForm({
      productName: item.productName || "",
      marketName: item.marketName || "",
      district: item.district || "",
      state: item.state || "",
      marketPrice: item.marketPrice ?? "",
      unit: item.unit || "kg",
      marketDate: item.marketDate || "",
      source: item.source || ""
    });

    setEditId(item.id);
    setMessage("");
    setError("");

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this market price?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(
        `http://localhost:8080/api/market-prices/${id}`
      );

      setMessage("Market price deleted successfully!");

      if (editId === id) {
        setEditId(null);
        setForm(initialForm);
      }

      await fetchPrices();

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to delete market price."
      );
    }
  };

  const cancelEdit = () => {
    setEditId(null);
    setForm(initialForm);
    setMessage("");
    setError("");
  };

  return (
    <div className="admin-market-page">

      <header className="admin-market-header">
        <h2>💰 Manage Market Prices</h2>
        <Link to="/admin-dashboard">Back to Dashboard</Link>
      </header>

      <main className="admin-market-content">

        <h1>Daily Market Prices</h1>
        <p>Add, update and manage agricultural market price information.</p>

        <div className="admin-market-card">

          <h3>
            {editId !== null
              ? "✏️ Update Market Price"
              : "➕ Add New Market Price"}
          </h3>

          <form className="market-price-form" onSubmit={handleSubmit}>

            <input
              name="productName"
              placeholder="Product Name"
              value={form.productName}
              onChange={handleChange}
              required
            />

            <input
              name="marketName"
              placeholder="Market Name"
              value={form.marketName}
              onChange={handleChange}
              required
            />

            <input
              name="district"
              placeholder="District"
              value={form.district}
              onChange={handleChange}
              required
            />

            <input
              name="state"
              placeholder="State"
              value={form.state}
              onChange={handleChange}
              required
            />

            <input
              name="marketPrice"
              type="number"
              step="0.01"
              min="0.01"
              placeholder="Market Price"
              value={form.marketPrice}
              onChange={handleChange}
              required
            />

            <select
              name="unit"
              value={form.unit}
              onChange={handleChange}
            >
              <option value="kg">Per kg</option>
              <option value="quintal">Per quintal</option>
              <option value="ton">Per ton</option>
              <option value="piece">Per piece</option>
            </select>

            <input
              name="marketDate"
              type="date"
              value={form.marketDate}
              onChange={handleChange}
              required
            />

            <input
              name="source"
              placeholder="Source"
              value={form.source}
              onChange={handleChange}
              required
            />

            <button type="submit">
              {editId !== null ? "Update Market Price" : "Add Market Price"}
            </button>

            {editId !== null && (
              <button type="button" onClick={cancelEdit}>
                Cancel Edit
              </button>
            )}

          </form>

          {message && <p className="market-success">{message}</p>}
          {error && <p className="market-error">{error}</p>}

        </div>

        <div className="admin-market-card">

          <h3>Market Price Records ({prices.length})</h3>

          {loading && <p>Loading market prices...</p>}

          {!loading && (
            <div className="admin-market-table">

              <table>
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Market</th>
                    <th>District</th>
                    <th>Price</th>
                    <th>Date</th>
                    <th>Source</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>

                  {prices.length === 0 ? (
                    <tr>
                      <td colSpan="7">No market prices found.</td>
                    </tr>
                  ) : (
                    prices.map((item) => (
                      <tr key={item.id}>
                        <td>{item.productName}</td>
                        <td>{item.marketName}</td>
                        <td>{item.district}</td>
                        <td>₹{item.marketPrice} / {item.unit}</td>
                        <td>{item.marketDate}</td>
                        <td>{item.source}</td>

                        <td>
                          <button
                            type="button"
                            onClick={() => handleEdit(item)}
                          >
                            Edit
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDelete(item.id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  )}

                </tbody>
              </table>

            </div>
          )}

        </div>

      </main>
    </div>
  );
}

export default AdminMarketPrices;
