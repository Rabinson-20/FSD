
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Seeds.css";

function Seeds() {
  const [seeds, setSeeds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:8080/api/seeds/all")
      .then((response) => {
        setSeeds(response.data);
      })
      .catch(() => {
        setError("Unable to load seed information.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div className="seeds-page">

      <div className="seeds-header">
        <h2>🌾 Seed Information</h2>
        <p>Explore seed varieties, prices and suitable growing seasons.</p>
      </div>

      {loading && <p className="seeds-message">Loading seeds...</p>}

      {error && <p className="seeds-message">{error}</p>}

      <div className="seeds-grid">
        {seeds.map((seed) => (
          <div className="seed-card" key={seed.id}>

            <h3>🌱 {seed.seedName}</h3>

            <p><strong>Crop:</strong> {seed.cropName}</p>

            <p><strong>Variety:</strong> {seed.variety}</p>

            <p className="seed-price">
              ₹{seed.price} / kg
            </p>

            <p><strong>Season:</strong> {seed.season}</p>

            <p><strong>District:</strong> {seed.district}</p>

            <p>{seed.description}</p>

          </div>
        ))}
      </div>

      {!loading && seeds.length === 0 && !error && (
        <p className="seeds-message">No seed information available.</p>
      )}

    </div>
  );
}

export default Seeds;
