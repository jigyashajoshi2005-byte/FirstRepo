import React from "react";

function ArtistTopbar({ title, menuOpen, setMenuOpen }) {
  return (
    <header className="ad-topbar">
      <button
        className="ad-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        ☰
      </button>

      <div>
        <p>Kalakriti / Artist</p>
        <h3>{title}</h3>
      </div>

      <div className="ad-topbar-right">
        <input type="text" placeholder="Search artworks..." aria-label="Search artworks" />
        <span className="ad-avatar">A</span>
        <strong>Artist</strong>
      </div>
    </header>
  );
}

export default ArtistTopbar;