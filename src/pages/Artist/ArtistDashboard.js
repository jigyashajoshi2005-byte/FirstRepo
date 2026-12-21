
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function ArtistDashboard() {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("Dashboard");
  const [menuOpen, setMenuOpen] = useState(false);

  const menuItems = [
    { name: "Dashboard", icon: "⌂" },
    { name: "My Artworks", icon: "▧" },
    { name: "Upload Artwork", icon: "+" },
    { name: "Orders", icon: "▤" },
    { name: "Sales & Earnings", icon: "₹" },
    { name: "My Profile", icon: "♙" },
  ];

  function changeTab(name) {
    setMenuOpen(false);

    if (name === "Upload Artwork") {
      navigate("/upload-painting");
      return;
    }

    setActiveTab(name);
  }

  function renderContent() {
    if (activeTab === "Dashboard") {
      return (
        <>
          <div className="artist-welcome">
            <div>
              <p className="artist-eyebrow">ARTIST STUDIO</p>
              <h1>Welcome, Artist!</h1>
              <p>Manage your artworks and grow your creative journey.</p>
            </div>
            <div className="artist-welcome-icon">✿</div>
          </div>

          <h2 className="artist-section-title">Your Overview</h2>

          <div className="artist-stats">
            {[
              ["My Artworks", "▧"],
              ["Total Orders", "▤"],
              ["Total Sales", "₹"],
              ["Total Earnings", "✧"],
            ].map(([label, icon]) => (
              <div className="artist-stat-card" key={label}>
                <div className="artist-stat-icon">{icon}</div>
                <p>{label}</p>
                <h2>—</h2>
                <span>Available after backend connection</span>
              </div>
            ))}
          </div>

          <div className="artist-empty-card">
            <div className="artist-empty-icon">✿</div>
            <h3>Your creative studio is ready!</h3>
            <p>
              Upload your paintings and manage your artwork from
              this dashboard. Your activity will appear here after
              backend integration.
            </p>
            <button onClick={() => navigate("/upload-painting")}>
              + Upload Your First Artwork
            </button>
          </div>
        </>
      );
    }

    const sections = {
      "My Artworks": {
        title: "My Artworks",
        description: "View and manage the paintings you have uploaded.",
        icon: "▧",
      },
      Orders: {
        title: "Customer Orders",
        description: "View orders received for your artworks.",
        icon: "▤",
      },
      "Sales & Earnings": {
        title: "Sales & Earnings",
        description: "Track your artwork sales and earnings.",
        icon: "₹",
      },
      "My Profile": {
        title: "My Artist Profile",
        description: "Manage your artist information and profile details.",
        icon: "♙",
      },
    };

    const section = sections[activeTab];

    return (
      <div className="artist-panel">
        <h2>{section.title}</h2>
        <p className="artist-description">{section.description}</p>

        {activeTab === "My Artworks" && (
          <button
            className="artist-primary-btn"
            onClick={() => navigate("/upload-painting")}
          >
            + Upload New Artwork
          </button>
        )}

        <div className="artist-empty-card">
          <div className="artist-empty-icon">{section.icon}</div>
          <h3>No data available yet</h3>
          <p>
            {section.title} information will appear here after
            connecting the backend.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="artist-layout">
      {menuOpen && (
        <div
          className="artist-overlay"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <aside className={`artist-sidebar ${menuOpen ? "open" : ""}`}>
        <div className="artist-brand">
          <h2>KALAKRITI</h2>
          <span>ARTIST STUDIO</span>
        </div>

        <p className="artist-menu-label">MENU</p>

        <nav className="artist-navigation">
          {menuItems.map((item) => (
            <button
              key={item.name}
              className={
                activeTab === item.name
                  ? "artist-nav-link active"
                  : "artist-nav-link"
              }
              onClick={() => changeTab(item.name)}
            >
              <span className="artist-nav-icon">{item.icon}</span>
              {item.name}
              {activeTab === item.name && (
                <span className="artist-nav-arrow">›</span>
              )}
            </button>
          ))}
        </nav>

        <div className="artist-sidebar-bottom">
          <div className="artist-profile">
            <div className="artist-avatar">A</div>
            <div>
              <strong>Artist Account</strong>
              <span>Kalakriti Artist</span>
            </div>
          </div>

          <button
            className="artist-logout"
            onClick={() => {
              sessionStorage.removeItem("kalakritiRole");
              navigate("/login", { replace: true });
            }}
          >
            ↪ Logout
          </button>
        </div>
      </aside>

      <main className="artist-main">
        <header className="artist-topbar">
          <button
            className="artist-menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            ☰
          </button>

          <div>
            <p>Kalakriti / Artist</p>
            <h3>{activeTab}</h3>
          </div>

          <div className="artist-topbar-right">
            <span className="artist-status-dot" />
            Artist
          </div>
        </header>

        <section className="artist-content">
          {renderContent()}
        </section>

        <footer className="artist-footer">
          © 2026 Kalakriti. All rights reserved.
        </footer>
      </main>
    </div>
  );
}

export default ArtistDashboard;
