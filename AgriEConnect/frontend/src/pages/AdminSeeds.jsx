
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./AdminSeeds.css";

const initialForm = {
  seedName: "",
  cropName: "",
  seedVariety: "",
  price: "",
  unit: "kg",
  season: "",
  district: "",
  state: "Tamil Nadu",
  description: ""
};

function AdminSeeds() {
  const [seeds, setSeeds] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const fetchSeeds = async () => {
    try {
      setLoading(true);

      const response = await axios.get(
        "http://localhost:8080/api/seeds/all"
      );

      setSeeds(response.data);
      setError("");
    } catch (err) {
      setError("Unable to load seed information. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSeeds();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value
    });
  };

  const resetForm = () => {
    setForm(initialForm);
    setEditId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !form.seedName.trim() ||
      !form.cropName.trim() ||
      !form.price ||
      Number(form.price) <= 0
    ) {
      setError("Enter seed name, crop name and a valid positive price.");
      return;
    }

    try {
      setSaving(true);
      setError("");
      setMessage("");

      const seedData = {
        ...form,
        price: Number(form.price)
      };

      if (editId !== null) {
        await axios.put(
          `http://localhost:8080/api/seeds/${editId}`,
          seedData
        );

        setMessage("Seed information updated successfully!");
      } else {
        await axios.post(
          "http://localhost:8080/api/seeds/add",
          seedData
        );

        setMessage("New seed added successfully!");
      }

      resetForm();
      await fetchSeeds();

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to save seed information. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (seed) => {
    setEditId(seed.id);

    setForm({
      seedName: seed.seedName || "",
      cropName: seed.cropName || "",
      seedVariety: seed.seedVariety || "",
      price: seed.price ?? "",
      unit: seed.unit || "kg",
      season: seed.season || "",
      district: seed.district || "",
      state: seed.state || "Tamil Nadu",
      description: seed.description || ""
    });

    setMessage("");
    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <div className="admin-seeds-page">

      <div className="admin-seeds-header">
        <h2>🌱 Manage Seed Information</h2>
        <p>
          Add, update and monitor seed information across different districts.
        </p>
      </div>

      <div className="admin-seeds-content">

        <div className="admin-seeds-summary">
          <h3>Total Seeds: {seeds.length}</h3>
          <p>Available seed information in AgriEConnect Platform</p>
        </div>

        {message && (
          <div className="seed-success">
            {message}
          </div>
        )}

        {error && (
          <div className="seed-error">
            {error}
            <button type="button" onClick={() => setError("")}>
              Close
            </button>
          </div>
        )}

        {/* Add and Edit Form */}
        <div className="admin-seeds-form-card">

          <h3>
            {editId !== null
              ? "✏️ Edit Seed Information"
              : "➕ Add New Seed"}
          </h3>

          <form onSubmit={handleSubmit}>

            <div className="admin-seeds-form-grid">

              <div className="admin-seeds-form-group">
                <label>Seed Name *</label>
                <input
                  type="text"
                  name="seedName"
                  value={form.seedName}
                  onChange={handleChange}
                  placeholder="Enter seed name"
                  required
                />
              </div>

              <div className="admin-seeds-form-group">
                <label>Crop Name *</label>
                <input
                  type="text"
                  name="cropName"
                  value={form.cropName}
                  onChange={handleChange}
                  placeholder="Enter crop name"
                  required
                />
              </div>

              <div className="admin-seeds-form-group">
                <label>Seed Variety</label>
                <input
                  type="text"
                  name="seedVariety"
                  value={form.seedVariety}
                  onChange={handleChange}
                  placeholder="Example: TMV 7"
                />
              </div>

              <div className="admin-seeds-form-group">
                <label>Price *</label>
                <input
                  type="number"
                  name="price"
                  value={form.price}
                  onChange={handleChange}
                  placeholder="Enter price"
                  min="0.01"
                  step="0.01"
                  required
                />
              </div>

              <div className="admin-seeds-form-group">
                <label>Unit</label>
                <select
                  name="unit"
                  value={form.unit}
                  onChange={handleChange}
                >
                  <option value="kg">kg</option>
                  <option value="packet">Packet</option>
                  <option value="bag">Bag</option>
                </select>
              </div>

              <div className="admin-seeds-form-group">
                <label>Season</label>
                <input
                  type="text"
                  name="season"
                  value={form.season}
                  onChange={handleChange}
                  placeholder="Example: Kharif"
                />
              </div>

              <div className="admin-seeds-form-group">
                <label>District</label>
                <input
                  type="text"
                  name="district"
                  value={form.district}
                  onChange={handleChange}
                  placeholder="Enter district"
                />
              </div>

              <div className="admin-seeds-form-group">
                <label>State</label>
                <input
                  type="text"
                  name="state"
                  value={form.state}
                  onChange={handleChange}
                />
              </div>

              <div className="admin-seeds-form-group full-width">
                <label>Description</label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Enter seed information"
                  rows="3"
                />
              </div>

            </div>

            <div className="admin-seeds-actions">

              <button
                type="submit"
                className="seed-save-btn"
                disabled={saving}
              >
                {saving
                  ? "Saving..."
                  : editId !== null
                    ? "Update Seed"
                    : "Add Seed"}
              </button>

              {editId !== null && (
                <button
                  type="button"
                  className="seed-cancel-btn"
                  onClick={resetForm}
                >
                  Cancel
                </button>
              )}

            </div>

          </form>
        </div>

        {/* Seed Details Table */}
        <div className="admin-seeds-table-card">

          <h3>Seed Information Details</h3>

          {loading ? (
            <p className="seed-empty">Loading seed information...</p>
          ) : (
            <table className="admin-seeds-table">

              <thead>
                <tr>
                  <th>ID</th>
                  <th>Seed Name</th>
                  <th>Crop</th>
                  <th>Variety</th>
                  <th>Price</th>
                  <th>Season</th>
                  <th>District</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {seeds.length > 0 ? (
                  seeds.map((seed) => (
                    <tr key={seed.id}>
                      <td>{seed.id}</td>
                      <td>{seed.seedName}</td>
                      <td>{seed.cropName}</td>
                      <td>{seed.seedVariety}</td>
                      <td className="seed-price">
                        ₹{seed.price} / {seed.unit || "kg"}
                      </td>
                      <td>
                        <span className="seed-season">
                          {seed.season}
                        </span>
                      </td>
                      <td>{seed.district}</td>
                      <td>
                        <button
                          className="seed-edit-btn"
                          onClick={() => handleEdit(seed)}
                        >
                          Edit
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="8" className="seed-empty">
                      No seed information available.
                    </td>
                  </tr>
                )}
              </tbody>

            </table>
          )}

        </div>

      </div>
    </div>
  );
}

export default AdminSeeds;
