
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./SeasonalCrops.css";

function SeasonalCrops() {
  const [crops, setCrops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:8080/api/seasonal-crops/all")
      .then((response) => {
        setCrops(response.data);
      })
      .catch(() => {
        setError("Unable to load seasonal crops.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div className="seasonal-page">

      <div className="seasonal-header">
        <h2>🌱 Seasonal Crop Information</h2>
        <p>Discover suitable crops for your region.</p>
      </div>

      {loading && (
        <p className="seasonal-message">Loading crops...</p>
      )}

      {error && (
        <p className="seasonal-message">{error}</p>
      )}

      <div className="seasonal-grid">
        {crops.map((crop) => (
          <div className="seasonal-card" key={crop.id}>
            <h3>🌾 {crop.cropName}</h3>
            <p><strong>Season:</strong> {crop.season}</p>
            <p><strong>District:</strong> {crop.district}</p>
            <p><strong>State:</strong> {crop.state}</p>
            <p><strong>Soil Type:</strong> {crop.soilType}</p>
            <p><strong>Sowing Period:</strong> {crop.sowingPeriod}</p>
            <p>{crop.description}</p>
          </div>
        ))}
      </div>

      {!loading && crops.length === 0 && !error && (
        <p className="seasonal-message">
          No seasonal crops available.
        </p>
      )}

    </div>
  );
}

export default SeasonalCrops;
