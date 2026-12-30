import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ArtistSidebar from "./ArtistSidebar";
import ArtistTopbar from "./ArtistTopbar";
import MyArtworks from "./MyArtworks";

const stats = [
  ["My Artworks", "▧"],
  ["Total Orders", "▤"],
  ["Total Sales", "₹"],
  ["Total Earnings", "✧"],
];

const sections = {
  Orders: "View orders received for your artworks.",
  "Sales & Earnings": "Track your artwork sales and earnings.",
  "My Profile": "Manage your artist information and profile details.",
};

function EmptyTable({ title, heads, message }) {
  return (
    <div className="ad-card">
      <h2>{title}</h2>
      <div className="ad-table-wrap">
        <table className="ad-table">
          <thead>
            <tr>{heads.map((h) => <th key={h}>{h}</th>)}</tr>
          </thead>
          <tbody>
            <tr><td colSpan={heads.length}>{message}</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ArtistDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [menuOpen, setMenuOpen] = useState(false);

  const changeTab = (name) => {
    setMenuOpen(false);
    if (name === "Upload Artwork") {
      navigate("/upload-painting");
      return;
    }
    setActiveTab(name);
  };

  return (
    <div className="ad-layout">
      <ArtistSidebar
        activeTab={activeTab}
        changeTab={changeTab}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />

      <main className="ad-main">
        <ArtistTopbar title={activeTab} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

        <section className="ad-content">
          {activeTab === "Dashboard" ? (
            <>
              <div className="ad-hero">
                <h1>Welcome, Artist!</h1>
                <p>Manage your artworks and grow your creative journey.</p>
              </div>

              <div className="ad-stats">
                {stats.map(([label, icon]) => (
                  <div className="ad-card ad-stat" key={label}>
                    <div>
                      <p>{label}</p>
                      <strong>—</strong>
                    </div>
                    <span>{icon}</span>
                  </div>
                ))}
              </div>

              <div className="ad-grid">
                <div className="ad-column">
                  <EmptyTable
                    title="Recent Orders"
                    heads={["Order", "Artwork", "Amount", "Status"]}
                    message="No orders yet"
                  />
                  <EmptyTable
                    title="My Artworks"
                    heads={["Artwork", "Category", "Price", "Status"]}
                    message="No artworks uploaded yet"
                  />
                </div>

                <div className="ad-column">
                  <div className="ad-card">
                    <h2>Upload Artwork</h2>
                    <p>Add a painting to your studio.</p>
                    <button className="ad-btn" onClick={() => navigate("/upload-painting")}>
                      Upload Artwork
                    </button>
                  </div>
                  <div className="ad-card">
                    <h2>Sales &amp; Earnings</h2>
                    <p>Total sales: —</p>
                    <p>Total earnings: —</p>
                  </div>
                  <div className="ad-card">
                    <h2>My Profile</h2>
                    <p>Name: —</p>
                    <p>Email: —</p>
                    <p>Bio: Not added yet</p>
                  </div>
                </div>
              </div>
            </>
          ) : activeTab === "My Artworks" ? (
            <MyArtworks />
          ) : (
            <div className="ad-card">
              <h2>{activeTab}</h2>
              <p>{sections[activeTab]}</p>
              <p>No data available yet.</p>
            </div>
          )}
        </section>

        <footer className="ad-footer">© 2026 Kalakriti. All rights reserved.</footer>
      </main>
    </div>
  );
}

export default ArtistDashboard;