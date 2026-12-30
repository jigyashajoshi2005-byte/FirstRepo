import React, { useState } from "react";

import { FaEnvelope } from "react-icons/fa";
import { FaBell } from "react-icons/fa";
import { IoDocuments } from "react-icons/io5";

function AdminTopbar({ pageTitle, menuOpen, setMenuOpen, searchValue, onSearchChange }) {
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
        <header className="admin-topbar admin-topbar--ref">
            <div className="admin-topbar-left">
                {setMenuOpen && (
                    <button
                        type="button"
                        className="admin-menu-toggle"
                        aria-label="Toggle navigation"
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        <i className="bi bi-list"></i>
                    </button>
                )}

                <div className="admin-topbar-brand">
                    <span className="admin-topbar-mark">K</span>
                    <div className="admin-header-title">
                        <p>Kalakriti <span>/</span> Admin</p>
                        <h2>{pageTitle}</h2>
                    </div>
                </div>
            </div>

            <div className="admin-topbar-right-group">
                <div className="admin-topbar-search">
                    <input
                        type="text"
                        placeholder="Search..."
                        value={query}
                        onChange={handleSearch}
                        aria-label="Search admin panel"
                    />
                    {/* <i className="bi bi-search"></i> */}
                </div>

                <div className="admin-topbar-actions">
                    <button type="button" className="admin-icon-btn" aria-label="Messages">
                        <i className="bi bi-envelope-fill"></i>
                        <FaEnvelope />

                        <span className="admin-dot"></span>
                    </button>

                    <button type="button" className="admin-icon-btn" aria-label="Notifications">
                        <FaBell />
                        <span className="admin-dot"></span>
                    </button>

                    <button type="button" className="admin-icon-btn" aria-label="Reports">
                        <IoDocuments />
                        <span className="admin-dot"></span>
                    </button>
                </div>

                <div className="admin-header-right">
                    <div className="admin-avatar">A</div>
                    <span className="admin-name">Administrator</span>
                </div>
            </div>
        </header>
    );
}

export default AdminTopbar;