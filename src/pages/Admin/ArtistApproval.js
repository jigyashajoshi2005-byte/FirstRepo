import React, { useState } from "react";
import AdminSidebar from "./AdminSidebar";
import AdminTopbar from "./AdminTopbar";

function ArtistApproval() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [users, setUsers] = useState(() => {
        return JSON.parse(localStorage.getItem("users")) || [];
    });

    // Get all artists from localStorage
    const artists = users.filter(
        (user) => user.role?.toLowerCase() === "artist"
    );

    // Filter artists using the topbar search input
    const filteredArtists = artists.filter((artist) => {
        const q = searchQuery.toLowerCase();
        const name = (artist.name || artist.fullName || "").toLowerCase();
        const email = (artist.email || "").toLowerCase();
        const artType = (artist.artType || artist.category || "").toLowerCase();
        return name.includes(q) || email.includes(q) || artType.includes(q);
    });

    function updateStatus(email, newStatus) {
        const updatedUsers = users.map((user) =>
            user.email === email ? { ...user, status: newStatus } : user
        );

        setUsers(updatedUsers);
        localStorage.setItem("users", JSON.stringify(updatedUsers));
    }

    function getStatusLabel(status) {
        const s = (status || "pending").toLowerCase();
        if (s === "approved" || s === "active") return "Active";
        if (s === "rejected" || s === "inactive") return "Inactive";
        return "Pending";
    }

    return (
        <div className="admin-layout">
            <AdminSidebar
                activeTab="Artist Approval"
                menuOpen={menuOpen}
                setMenuOpen={setMenuOpen}
            />

            <div className="admin-main">
                <AdminTopbar
                    pageTitle="Artist Approval"
                    menuOpen={menuOpen}
                    setMenuOpen={setMenuOpen}
                    searchValue={searchQuery}
                    onSearchChange={setSearchQuery}
                />

                <main className="admin-content">
                    <div className="admin-panel">
                        <h2>Artist Approval</h2>
                        <p className="admin-description">
                            Review, verify, and approve or reject artist registrations.
                        </p>

                        <div className="admin-table-wrap">
                            <table className="admin-table">
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Name</th>
                                        <th>Email</th>
                                        <th>Art Type</th>
                                        <th>Status</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredArtists.length === 0 ? (
                                        <tr>
                                            <td colSpan="6" className="artist-empty-row">
                                                <strong>No Artists Found</strong> — New artist registrations will appear here.
                                            </td>
                                        </tr>
                                    ) : (
                                        filteredArtists.map((artist, index) => {
                                            const label = getStatusLabel(artist.status);
                                            return (
                                                <tr key={artist.email || index}>
                                                    <td>{artist.id || `ART-${index + 1}`}</td>
                                                    <td>{artist.name || artist.fullName || "Artist"}</td>
                                                    <td>{artist.email}</td>
                                                    <td>{artist.artType || artist.category || "Landscape"}</td>
                                                    <td>
                                                        <span className={`status-pill status-${label.toLowerCase()}`}>
                                                            {label}
                                                        </span>
                                                    </td>
                                                    <td>
                                                        <div className="artist-actions">
                                                            <button
                                                                className="approve-btn"
                                                                onClick={() => updateStatus(artist.email, "active")}
                                                            >
                                                                Approve
                                                            </button>
                                                            <button
                                                                className="reject-btn"
                                                                onClick={() => updateStatus(artist.email, "inactive")}
                                                            >
                                                                Reject
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            );
                                        })
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </main>

                <footer className="admin-footer">
                    © 2026 Kalakriti. All rights reserved.
                </footer>
            </div>
        </div>
    );
}

export default ArtistApproval;