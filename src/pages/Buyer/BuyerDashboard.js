
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function BuyerDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [menuOpen, setMenuOpen] = useState(false);

  const menuItems = [
    { name: "Dashboard", icon: "⌂" },
    { name: "Browse Artworks", icon: "▧", path: "/paintings" },
    { name: "My Wishlist", icon: "♡", path: "/myfav" },
    { name: "My Cart", icon: "🛒", path: "/mycart" },
    { name: "My Orders", icon: "▤" },
    { name: "My Profile", icon: "♙" },
  ];

  function changeTab(item) {
    setMenuOpen(false);

    if (item.path) {
      navigate(item.path);
    } else {
      setActiveTab(item.name);
    }
  }

  function renderContent() {
    if (activeTab === "Dashboard") {
      return (
        <>
          <div className="buyer-welcome">
            <div>
              <p className="buyer-eyebrow">YOUR ART SPACE</p>
              <h1>Welcome to Your Dashboard!</h1>
              <p>Discover beautiful artworks and find something you love.</p>
              <button onClick={() => navigate("/paintings")}>
                Explore Artworks →
              </button>
            </div>
            <div className="buyer-welcome-icon">♡</div>
          </div>

          <h2 className="buyer-section-title">Your Shopping Overview</h2>

          <div className="buyer-stats">
            {[
              ["My Wishlist", "♡"],
              ["Cart Items", "🛒"],
              ["My Orders", "▤"],
            ].map(([label, icon]) => (
              <div className="buyer-stat-card" key={label}>
                <div className="buyer-stat-icon">{icon}</div>
                <p>{label}</p>
                <h2>—</h2>
                <span>Available after backend connection</span>
              </div>
            ))}
          </div>

          <div className="buyer-empty-card">
            <div className="buyer-empty-icon">✧</div>
            <h3>Your art journey starts here!</h3>
            <p>
              Browse paintings, save your favourites, and add
              beautiful artworks to your cart.
            </p>
            <button onClick={() => navigate("/paintings")}>
              Browse Paintings
            </button>
          </div>
        </>
      );
    }

    const sections = {
      "My Orders": {
        title: "My Orders",
        description: "Track your purchased artworks and order details.",
        icon: "▤",
      },
      "My Profile": {
        title: "My Profile",
        description: "Manage your personal information and account details.",
        icon: "♙",
      },
    };

    const section = sections[activeTab];

    return (
      <div className="buyer-panel">
        <h2>{section.title}</h2>
        <p className="buyer-description">{section.description}</p>

        <div className="buyer-empty-card">
          <div className="buyer-empty-icon">{section.icon}</div>
          <h3>No information available yet</h3>
          <p>
            {section.title} details will appear here after
            backend integration.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="buyer-layout">
      {menuOpen && (
        <div
          className="buyer-overlay"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <aside className={`buyer-sidebar ${menuOpen ? "open" : ""}`}>
        <div className="buyer-brand">
          <h2>KALAKRITI</h2>
          <span>BUYER SPACE</span>
        </div>

        <p className="buyer-menu-label">MENU</p>

        <nav className="buyer-navigation">
          {menuItems.map((item) => (
            <button
              key={item.name}
              className={
                activeTab === item.name
                  ? "buyer-nav-link active"
                  : "buyer-nav-link"
              }
              onClick={() => changeTab(item)}
            >
              <span className="buyer-nav-icon">{item.icon}</span>
              {item.name}
              {activeTab === item.name && (
                <span className="buyer-nav-arrow">›</span>
              )}
            </button>
          ))}
        </nav>

        <div className="buyer-sidebar-bottom">
          <div className="buyer-profile">
            <div className="buyer-avatar">B</div>
            <div>
              <strong>Buyer Account</strong>
              <span>Kalakriti Member</span>
            </div>
          </div>

          <button
            className="buyer-logout"
            onClick={() => {
              sessionStorage.removeItem("kalakritiRole");
              navigate("/login", { replace: true });
            }}
          >
            ↪ Logout
          </button>
        </div>
      </aside>

      <main className="buyer-main">
        <header className="buyer-topbar">
          <button
            className="buyer-menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            ☰
          </button>

          <div>
            <p>Kalakriti / Buyer</p>
            <h3>{activeTab}</h3>
          </div>

          <div className="buyer-topbar-right">
            <span className="buyer-status-dot" />
            Buyer
          </div>
        </header>

        <section className="buyer-content">
          {renderContent()}
        </section>

        <footer className="buyer-footer">
          © 2026 Kalakriti. All rights reserved.
        </footer>
      </main>
    </div>
  );
}

export default BuyerDashboard;
