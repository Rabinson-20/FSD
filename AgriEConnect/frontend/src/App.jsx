
import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Login from "./pages/login";
import Register from "./pages/register";

import FarmerDashboard from "./pages/FarmerDashboard";
import AddProduct from "./pages/AddProduct";
import MyProducts from "./pages/MyProducts";
import FarmerOffers from "./pages/FarmerOffers";

import WholesaleBuyerDashboard from "./pages/WholesaleBuyerDashboard";
import BuyerProducts from "./pages/BuyerProducts";
import BuyerOffers from "./pages/BuyerOffers";

import MarketPrices from "./pages/MarketPrices";
import SeasonalCrops from "./pages/SeasonalCrops";
import Seeds from "./pages/Seeds";
import BuyerOrders from "./pages/BuyerOrders";
import FarmerOrders from "./pages/FarmerOrders";
import AdminDashboard from "./pages/AdminDashboard";
import AdminFarmers from "./pages/AdminFarmers";
import AdminBuyers from "./pages/AdminBuyers";
import AdminProducts from "./pages/AdminProducts";
import AdminOffers from "./pages/AdminOffers";
import AdminOrders from "./pages/AdminOrders";
import AdminMarketPrices from "./pages/AdminMarketPrices";
import AdminSeasonalCrops from "./pages/AdminSeasonalCrops";
import AdminSeeds from "./pages/AdminSeeds";

function Home() {
  return (
    <div className="app">

      {/* Navigation */}
      <nav className="navbar">

        <div className="logo">
          <span className="logo-mark">🌱</span>
          <span>AgriEConnect</span>
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="nav-buttons">
          <Link to="/login" className="login-btn">
            Login
          </Link>

          <Link to="/register" className="register-btn">
            Register
          </Link>
        </div>

      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">

        <div className="hero-content">

          <div className="hero-tagline">
            <span>🌿</span>
            DIRECT FARMER TO BUYER MARKETPLACE
          </div>

          <h1>
            Fresh produce.
            <br />
            <span>Fairer trade.</span>
          </h1>

          <p>
            Connect with trusted farmers, discover quality harvests,
            and negotiate better prices—all in one simple marketplace.
          </p>

          <div className="hero-buttons">
            <Link to="/login" className="primary-btn">
              Explore Marketplace <span>→</span>
            </Link>

            <Link to="/register" className="secondary-btn">
              Create Account
            </Link>
          </div>

          <div className="hero-trust">
            <div className="trust-avatars">
              <span>👨🏽‍🌾</span>
              <span>👩🏻‍🌾</span>
              <span>🧑🏾‍🌾</span>
            </div>
            <div>
              <strong>Growing together</strong>
              <small>Farmers and buyers connected directly</small>
            </div>
          </div>

        </div>

        <div className="hero-image">
          <div className="hero-image-backdrop"></div>
          <img
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=900"
            alt="Green agricultural farmland"
          />
          <div className="floating-card floating-card-top">
            <span className="floating-icon">🌱</span>
            <div>
              <strong>Fresh harvest</strong>
              <small>Listed by local farmers</small>
            </div>
          </div>
          <div className="floating-card floating-card-bottom">
            <span className="floating-icon">🤝</span>
            <div>
              <strong>Direct trade</strong>
              <small>No unnecessary middlemen</small>
            </div>
          </div>
        </div>

      </section>

      <section className="market-strip" aria-label="Marketplace highlights">
        <div>
          <strong>Direct</strong>
          <span>Farmer connection</span>
        </div>
        <div>
          <strong>Live</strong>
          <span>Market prices</span>
        </div>
        <div>
          <strong>Easy</strong>
          <span>Price negotiation</span>
        </div>
        <div>
          <strong>Trusted</strong>
          <span>Order tracking</span>
        </div>
      </section>

      {/* Features */}
      <section className="features" id="features">

        <div className="section-heading">

          <span>OUR SERVICES</span>

          <h2>Everything Farmers Need</h2>

          <p>
            A digital platform designed to support farmers
            and wholesale buyers.
          </p>

        </div>

        <div className="feature-grid">

          <div className="feature-card">
            <div className="feature-icon">🌾</div>
            <span className="feature-number">01</span>

            <h3>Farmer Marketplace</h3>

            <p>
              Farmers can list their harvested fruits and
              vegetables directly for wholesale buyers.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <span className="feature-number">02</span>

            <h3>Market Price Updates</h3>

            <p>
              Compare farmer expected prices with reference
              market prices.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🌱</div>
            <span className="feature-number">03</span>

            <h3>Seasonal Crop Information</h3>

            <p>
              Discover seasonal crops based on district
              and growing conditions.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🤝</div>
            <span className="feature-number">04</span>

            <h3>Price Negotiation</h3>

            <p>
              Buyers and farmers can communicate through
              price offers and counter-offers.
            </p>
          </div>

        </div>

      </section>

      <section className="how-it-works" id="how-it-works">
        <div className="section-heading">
          <span>SIMPLE & TRANSPARENT</span>
          <h2>How AgriEConnect Works</h2>
          <p>From listing to delivery in three easy steps.</p>
        </div>

        <div className="steps-grid">
          <article className="step-card">
            <div className="step-icon">1</div>
            <h3>Discover produce</h3>
            <p>Browse verified farm listings and compare market prices.</p>
          </article>
          <article className="step-card">
            <div className="step-icon">2</div>
            <h3>Make an offer</h3>
            <p>Send your quantity and price directly to the farmer.</p>
          </article>
          <article className="step-card">
            <div className="step-icon">3</div>
            <h3>Track your order</h3>
            <p>Follow the journey from confirmation to completion.</p>
          </article>
        </div>
      </section>

      {/* About */}
      <section className="about" id="about">

        <div>

          <span>ABOUT OUR PLATFORM</span>

          <h2>
            Supporting Agriculture Through Technology
          </h2>

          <p>
            AgriEConnect Platform creates a direct connection
            between farmers and wholesale buyers. Our goal is
            to make agricultural trading more transparent,
            accessible and efficient.
          </p>

        </div>

        <div className="about-highlight">

          <h3>From Farm to Wholesale Market</h3>

          <p>
            Better connections. Transparent prices.
            Stronger agricultural communities.
          </p>

        </div>

      </section>

      {/* Footer */}
      <footer id="contact">

        <h2>🌱 AgriEConnect Platform</h2>

        <p>
          Connecting Farmers. Empowering Agriculture.
        </p>

        <p>
          © 2026 AgriEConnect Platform. All rights reserved.
        </p>

      </footer>

    </div>
  );
}


function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* Authentication */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Farmer Dashboard */}
        <Route
          path="/farmer-dashboard"
          element={<FarmerDashboard />}
        />

        <Route
          path="/add-product"
          element={<AddProduct />}
        />

        <Route
          path="/my-products"
          element={<MyProducts />}
        />

        <Route
          path="/farmer-offers"
          element={<FarmerOffers />}
        />

        {/* Wholesale Buyer Dashboard */}
        <Route
          path="/buyer-dashboard"
          element={<WholesaleBuyerDashboard />}
        />

        <Route
          path="/buyer-products"
          element={<BuyerProducts />}
        />

        <Route
          path="/buyer-offers"
          element={<BuyerOffers />}
        />

        {/* Common Information Pages */}
        <Route
          path="/market-prices"
          element={<MarketPrices />}
        />

        <Route
          path="/seasonal-crops"
          element={<SeasonalCrops />}
        />

        <Route
          path="/seeds"
          element={<Seeds />}
        />

        <Route
          path="/buyer-orders"
          element={<BuyerOrders />}
        />
        <Route
          path="/farmer-orders"
          element={<FarmerOrders />}
        />

        <Route
          path="/admin-dashboard"
          element={<AdminDashboard />}
        />

        <Route
          path="/admin-farmers"
          element={<AdminFarmers />}
        />

        <Route
          path="/admin-buyers"
          element={<AdminBuyers />}
        />

        <Route
          path="/admin-products"
          element={<AdminProducts />}
        />

        <Route
          path="/admin-offers"
          element={<AdminOffers />}
        />

        <Route
          path="/admin-orders"
          element={<AdminOrders />}
        />

        <Route
          path="/admin-market-prices"
          element={<AdminMarketPrices />}
        />

        <Route
          path="/admin-seasonal-crops"
          element={<AdminSeasonalCrops />}
        />

        <Route
          path="/admin-seeds"
          element={<AdminSeeds />}
        />



        
      </Routes>

    </BrowserRouter>
  );
}

export default App;
