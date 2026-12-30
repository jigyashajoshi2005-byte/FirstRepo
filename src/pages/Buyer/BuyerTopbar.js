import React, { useState } from "react";
import { FaEnvelope, FaBell } from "react-icons/fa";
import { BsCart3 } from "react-icons/bs";

function BuyerTopbar({ pageTitle, menuOpen, setMenuOpen, searchValue, onSearchChange }) {
  const [localSearch, setLocalSearch] = useState("");
  const query = searchValue !== undefined ? searchValue : localSearch;

  function handleSearch(e) {
    const value = e.target.value;
    if (onSearchChange) {
      onSearchChange(value);
    } else {
      setLocalSearch(value);
    }
  }

  return (
    <header className="buyer-topbar buyer-topbar--ref">
      <div className="buyer-topbar-left">
        {setMenuOpen && (
          <button
            type="button"
            className="buyer-menu-toggle"
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
        )}

        <div className="buyer-topbar-brand">
          <span className="buyer-topbar-mark">K</span>
          <div className="buyer-header-title">
            <p>Kalakriti <span>/</span> Buyer</p>
            <h2>{pageTitle}</h2>
          </div>
        </div>
      </div>

      <div className="buyer-topbar-right-group">
        <div className="buyer-topbar-search">
          <input
            type="text"
            placeholder="Search artworks..."
            value={query}
            onChange={handleSearch}
            aria-label="Search buyer panel"
          />
        </div>

        <div className="buyer-topbar-actions">
          <button type="button" className="buyer-icon-btn" aria-label="Messages">
            <FaEnvelope />
            <span className="buyer-dot"></span>
          </button>

          <button type="button" className="buyer-icon-btn" aria-label="Notifications">
            <FaBell />
            <span className="buyer-dot"></span>
          </button>

          <button type="button" className="buyer-icon-btn" aria-label="Cart">
            <BsCart3 />
            <span className="buyer-dot"></span>
          </button>
        </div>

        <div className="buyer-header-right">
          <div className="buyer-avatar">B</div>
          <span className="buyer-name">Buyer</span>
        </div>
      </div>
    </header>
  );
}

export default BuyerTopbar;