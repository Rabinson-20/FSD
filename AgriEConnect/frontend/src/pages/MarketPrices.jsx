
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./MarketPrices.css";

function MarketPrices() {
  const [prices, setPrices] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [priceResponse, productResponse] = await Promise.all([
          axios.get("http://localhost:8080/api/market-prices/all"),
          axios.get("http://localhost:8080/api/products/all")
        ]);

        setPrices(priceResponse.data);
        setProducts(productResponse.data);
      } catch (err) {
        setError("Unable to load market price information.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="market-prices-page">

      <div className="market-prices-header">
        <h2>📊 Daily Market Prices</h2>
        <p>
          Compare market reference prices with farmer selling prices.
        </p>
      </div>

      {loading && (
        <p className="market-prices-message">
          Loading market prices...
        </p>
      )}

      {error && (
        <p className="market-prices-message">{error}</p>
      )}

      <div className="market-prices-grid">

        {prices.map((item) => {

          const matchingProducts = products.filter((product) =>
            product.productName?.toLowerCase() ===
              item.productName?.toLowerCase() &&
            product.district?.toLowerCase() ===
              item.district?.toLowerCase()
          );

          return (
            <div className="market-price-card" key={item.id}>

              <h3>🌾 {item.productName}</h3>

              <p>
                <strong>Market:</strong> {item.marketName}
              </p>

              <p>
                <strong>District:</strong> {item.district}
              </p>

              <p className="price-value">
                Market Price: ₹{item.marketPrice} / {item.unit}
              </p>

              <p>
                <strong>Date:</strong> {item.marketDate}
              </p>

              <p>
                <strong>Source:</strong> {item.source}
              </p>

              <hr />

              <h4>👨‍🌾 Farmer Selling Prices</h4>

              {matchingProducts.length > 0 ? (
                matchingProducts.map((product) => (
                  <div key={product.id}>
                    <p>
                      <strong>Expected Price:</strong>{" "}
                      ₹{product.expectedPrice} / {product.unit}
                    </p>

                    <p>
                      <strong>Available Quantity:</strong>{" "}
                      {product.quantity} {product.unit}
                    </p>

                    <p>
                      <strong>Stock:</strong> {product.stockStatus}
                    </p>
                  </div>
                ))
              ) : (
                <p>No matching farmer products found.</p>
              )}

            </div>
          );
        })}

      </div>

      {!loading && prices.length === 0 && !error && (
        <p className="market-prices-message">
          No market prices available yet.
        </p>
      )}

    </div>
  );
}

export default MarketPrices;
