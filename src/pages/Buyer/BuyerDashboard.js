import React, { useState } from "react";
import { Link } from "react-router-dom";
import BuyerSidebar from "./BuyerSidebar";
import BuyerTopbar from "./BuyerTopbar";


function BuyerDashboard() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const topCards = [
    ["Saved Favourites", "—", "♡"],
    ["Cart Items", "—", "🛒"],
    ["Total Orders", "—", "▤"],
    ["Total Spent", "—", "₹"],
  ];

  return (
    <div className="buyer-layout">
      <BuyerSidebar
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />

      <main className="buyer-main">
        <BuyerTopbar
          pageTitle="Dashboard"
          menuOpen={menuOpen}
          setMenuOpen={setMenuOpen}
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
        />

        <section className="buyer-content">
          <div className="bd-hero">
            <h2>Welcome to Your Dashboard!</h2>
            <p>Discover beautiful artworks, track your purchases, and manage your art collection.</p>
          </div>

          <div className="bd-stats">
            {topCards.map(([label, value, icon]) => (
              <div className="bd-stat" key={label}>
                <div>
                  <p>{label}</p>
                  <strong>{value}</strong>
                </div>
                <span>{icon}</span>
              </div>
            ))}
          </div>

          <div className="buyer-panel">
            <h2>My Recent Orders</h2>
            <p className="buyer-description">
              Delivery status, payment status and ratings for your purchases.
            </p>

            <div className="buyer-table-wrap">
              <table className="buyer-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Artwork</th>
                    <th>Amount</th>
                    <th>Payment</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan="5" className="buyer-empty-row">
                      <strong>No Orders Yet</strong>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

            {/* Payments */}
          <div className="buyer-panel">
            <h2>My Payments</h2>
            <p className="buyer-description">
              Payment status details for smooth transaction and Delivery.
            </p>

            <div className="buyer-table-wrap">
              <table className="buyer-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Payment ID</th>
                    <th>Artwork</th>
                    <th>Amount</th>
                    <th>Payment</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan="5" className="buyer-empty-row">
                      <strong>No Payments Yet</strong>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="bd-row">
            <div className="buyer-dashboard-side-col">
              <div className="buyer-side-card">
                <h3>Delivery &amp; Profile</h3>
                <p className="buyer-side-meta">Name: —</p>
                <p className="buyer-side-meta">Email: —</p>
                <p className="buyer-side-meta">Delivery Address: Not added yet</p>
              </div>

              <div className="buyer-side-card">
                <h3>Cart Summary</h3>
                <p className="buyer-side-meta">Your cart is empty.</p>
                <Link to="/mycart" className="buyer-primary-btn">Go to Cart</Link>
              </div>
            </div>

            <div className="buyer-dashboard-side-col">
              <div className="buyer-side-card">
                <h3>Quick Links</h3>
                <div className="buyer-side-actions">
                  <Link to="/paintings" className="buyer-side-link">Browse Artworks <span>→</span></Link>
                  <Link to="/myfav" className="buyer-side-link">My Wishlist <span>→</span></Link>
                  <Link to="/myorders" className="buyer-side-link">My Orders <span>→</span></Link>
                  <Link to="/buyer/profile" className="buyer-side-link">Buyer Profile <span>→</span></Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <footer className="buyer-footer">
          © 2026 Kalakriti. All rights reserved.
        </footer>
      </main>

    </div>
  );
}

export default BuyerDashboard;