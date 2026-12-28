
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./AdminSeasonalCrops.css";

const initialForm = {
  cropName: "",
  season: "",
  district: "Thoothukudi",
  state: "Tamil Nadu",
  soilType: "",
  sowingPeriod: "",
  description: ""
};

function AdminSeasonalCrops() {
  const [crops, setCrops] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchCrops = async () => {
    try {
      const response = await axios.get(
        "http://localhost:8080/api/seasonal-crops/all"
      );
      setCrops(response.data);
      setError("");
    } catch (err) {
      setError("Unable to load seasonal crops.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCrops();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      if (editId !== null) {
        await axios.put(
          `http://localhost:8080/api/seasonal-crops/${editId}`,
          form
        );
        setMessage("Seasonal crop updated successfully!");
      } else {
        await axios.post(
          "http://localhost:8080/api/seasonal-crops/add",
          form
        );
        setMessage("Seasonal crop added successfully!");
      }

      setForm(initialForm);
      setEditId(null);
      await fetchCrops();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to save seasonal crop."
      );
    }
  };

  const handleEdit = (crop) => {
    setForm({
      cropName: crop.cropName || "",
      season: crop.season || "",
      district: crop.district || "",
      state: crop.state || "",
      soilType: crop.soilType || "",
      sowingPeriod: crop.sowingPeriod || "",
      description: crop.description || ""
    });

    setEditId(crop.id);
    setMessage("");
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this crop?")) {
      return;
    }

    try {
      await axios.delete(
        `http://localhost:8080/api/seasonal-crops/${id}`
      );

      setMessage("Seasonal crop deleted successfully!");

      if (editId === id) {
        setEditId(null);
        setForm(initialForm);
      }

      await fetchCrops();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to delete seasonal crop."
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
    <div className="admin-crops-page">

      <header className="admin-crops-header">
        <h2>🌱 Manage Seasonal Crops</h2>
        <Link to="/admin-dashboard">Back to Dashboard</Link>
      </header>

      <main className="admin-crops-content">

        <h1>Seasonal Crop Management</h1>
        <p>Manage crop information available to farmers and buyers.</p>

        <section className="admin-crops-card">
          <h3>
            {editId !== null
              ? "✏️ Update Seasonal Crop"
              : "➕ Add New Seasonal Crop"}
          </h3>

          <form className="admin-crops-form" onSubmit={handleSubmit}>

            <input
              name="cropName"
              placeholder="Crop Name"
              value={form.cropName}
              onChange={handleChange}
              required
            />

            <input
              name="season"
              placeholder="Season (e.g. Kharif)"
              value={form.season}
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
              name="soilType"
              placeholder="Soil Type"
              value={form.soilType}
              onChange={handleChange}
            />

            <input
              name="sowingPeriod"
              placeholder="Sowing Period"
              value={form.sowingPeriod}
              onChange={handleChange}
            />

            <textarea
              name="description"
              placeholder="Crop Description"
              value={form.description}
              onChange={handleChange}
              rows="3"
            />

            <button type="submit">
              {editId !== null ? "Update Crop" : "Add Crop"}
            </button>

            {editId !== null && (
              <button type="button" onClick={cancelEdit}>
                Cancel Edit
              </button>
            )}

          </form>

          {message && <p className="crop-success">{message}</p>}
          {error && <p className="crop-error">{error}</p>}
        </section>

        <section className="admin-crops-card">
          <h3>Seasonal Crop Records ({crops.length})</h3>

          {loading && <p>Loading seasonal crops...</p>}

          {!loading && (
            <div className="admin-crops-table">
              <table>
                <thead>
                  <tr>
                    <th>Crop</th>
                    <th>Season</th>
                    <th>District</th>
                    <th>Soil Type</th>
                    <th>Sowing Period</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {crops.length === 0 ? (
                    <tr>
                      <td colSpan="6">No seasonal crops found.</td>
                    </tr>
                  ) : (
                    crops.map((crop) => (
                      <tr key={crop.id}>
                        <td>{crop.cropName}</td>
                        <td>{crop.season}</td>
                        <td>{crop.district}</td>
                        <td>{crop.soilType}</td>
                        <td>{crop.sowingPeriod}</td>
                        <td>
                          <button
                            type="button"
                            onClick={() => handleEdit(crop)}
                          >
                            Edit
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDelete(crop.id)}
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
        </section>

      </main>
    </div>
  );
}

export default AdminSeasonalCrops;
