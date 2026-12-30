import React, { useState } from "react";
import { Link } from "react-router-dom";
import AdminSidebar from "./AdminSidebar";
import AdminTopbar from "./AdminTopbar";

function AdminDashboard() {
    const [menuOpen, setMenuOpen] = useState(false);

    // Read saved lists from localStorage
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const artworks = JSON.parse(localStorage.getItem("artworks")) || [];
    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    const transactions = JSON.parse(localStorage.getItem("transactions")) || [];
    const categories = JSON.parse(localStorage.getItem("categories")) || [];

    // Count buyers and artists
    const buyers = users.filter((u) => u.role?.toLowerCase() === "buyer").length;
    const artists = users.filter((u) => u.role?.toLowerCase() === "artist").length;

    // Artists still waiting for approval
    const pendingArtists = users.filter(
        (u) =>
            u.role?.toLowerCase() === "artist" &&
            (u.status || "pending").toLowerCase() !== "active"
    );

    // Paintings still waiting for check
    const pendingArtworks = artworks.filter(
        (a) => (a.status || "pending").toLowerCase() === "pending"
    ).length;

    // Money totals
    const revenue = transactions.reduce(
        (sum, t) => sum + Number(t.amount || t.total || 0),
        0
    );

    const escrowTotal = transactions
        .filter((t) => (t.status || "escrow").toLowerCase() === "escrow")
        .reduce((sum, t) => sum + Number(t.amount || t.total || 0), 0);

    const settledTotal = transactions
        .filter((t) => (t.status || "").toLowerCase() === "settled")
        .reduce((sum, t) => sum + Number(t.amount || t.total || 0), 0);

    const formatINR = (num) => `₹${Number(num || 0).toLocaleString("en-IN")}`;

    const topCards = [
        ["Total Buyers", buyers, "♙"],
        ["Total Artists", artists, "✧"],
        ["Total Artworks", artworks.length, "▧"],
        ["Platform Revenue", formatINR(revenue), "₹"]
    ];

    return (
        <div className="admin-layout">
            <AdminSidebar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

            <main className="admin-main">
                <AdminTopbar pageTitle="Dashboard" menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

                <section className="admin-content">
                    <div className="admin-panel">
                        <h2>Welcome to Kalakriti!</h2>
                        <p className="admin-description">Quick summary of your art store.</p>

                        <div className="admin-simple-stats">
                            {topCards.map(([label, value, icon]) => (
                                <div className="admin-simple-card" key={label}>
                                    <span>{icon}</span>
                                    <p>{label}</p>
                                    <h2>{value}</h2>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="admin-dashboard-grid">
                        <div className="admin-dashboard-main-col">
                            {/* New Uploaded Paintings */}
                            <div className="admin-panel admin-dashboard-section">
                                <h2>New Uploaded Paintings</h2>
                                <p className="admin-description">New paintings sent by artists.</p>

                                <div className="admin-table-wrap">
                                    <table className="admin-table">
                                        <thead>
                                            <tr>
                                                <th>Art ID</th>
                                                <th>Painting</th>
                                                <th>Artist</th>
                                                <th>Category</th>
                                                <th>Price</th>
                                                <th>Status</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {artworks.length === 0 ? (
                                                <tr>
                                                    <td colSpan="6" className="artist-empty-row">
                                                        <strong>No New Paintings</strong> — New uploads will show here.
                                                    </td>
                                                </tr>
                                            ) : (
                                                artworks.slice(0, 6).map((art, i) => {
                                                    const status = (art.status || "Pending").toLowerCase();
                                                    return (
                                                        <tr key={art.id || i}>
                                                            <td>{art.id || `ART-${i + 101}`}</td>
                                                            <td>{art.title || art.name || "Untitled"}</td>
                                                            <td>{art.artist || art.artistName || "Artist"}</td>
                                                            <td>{art.category || art.artType || "Abstract"}</td>
                                                            <td>{formatINR(art.price)}</td>
                                                            <td>
                                                                <span className={`status-pill status-${status}`}>
                                                                    {art.status || "Pending"}
                                                                </span>
                                                            </td>
                                                        </tr>
                                                    );
                                                })
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            {/* Recent Orders */}
                            <div className="admin-panel admin-dashboard-section">
                                <h2>Recent Orders</h2>
                                <p className="admin-description">Orders placed by buyers.</p>

                                <div className="admin-table-wrap">
                                    <table className="admin-table">
                                        <thead>
                                            <tr>
                                                <th>Order ID</th>
                                                <th>Buyer</th>
                                                <th>Artwork</th>
                                                <th>Amount</th>
                                                <th>Status</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {orders.length === 0 ? (
                                                <tr>
                                                    <td colSpan="5" className="artist-empty-row">
                                                        <strong>No Orders Yet</strong> — Buyer orders will show here.
                                                    </td>
                                                </tr>
                                            ) : (
                                                orders.slice(0, 6).map((order, i) => {
                                                    const status = (order.status || "Processing").toLowerCase();
                                                    return (
                                                        <tr key={order.id || i}>
                                                            <td>{order.id || `ORD-${i + 201}`}</td>
                                                            <td>{order.buyerName || order.buyer || "Buyer"}</td>
                                                            <td>{order.artworkTitle || order.title || "Painting"}</td>
                                                            <td>{formatINR(order.total || order.amount)}</td>
                                                            <td>
                                                                <span className={`status-pill status-${status}`}>
                                                                    {order.status || "Processing"}
                                                                </span>
                                                            </td>
                                                        </tr>
                                                    );
                                                })
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            {/* All Transactions */}
                            <div className="admin-panel admin-dashboard-section">
                                <h2>All Transactions</h2>
                                <p className="admin-description">Payments, holds, and payouts.</p>

                                <div className="admin-table-wrap">
                                    <table className="admin-table">
                                        <thead>
                                            <tr>
                                                <th>Txn ID</th>
                                                <th>Order Ref</th>
                                                <th>Method</th>
                                                <th>Amount</th>
                                                <th>Status</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {transactions.length === 0 ? (
                                                <tr>
                                                    <td colSpan="5" className="artist-empty-row">
                                                        <strong>No Transactions</strong> — Payment records will show here.
                                                    </td>
                                                </tr>
                                            ) : (
                                                transactions.slice(0, 6).map((txn, i) => {
                                                    const status = (txn.status || "Escrow").toLowerCase();
                                                    return (
                                                        <tr key={txn.id || i}>
                                                            <td>{txn.id || `TXN-${i + 901}`}</td>
                                                            <td>{txn.orderId || `ORD-${i + 201}`}</td>
                                                            <td>{txn.method || txn.paymentMethod || "UPI / Card"}</td>
                                                            <td>{formatINR(txn.amount || txn.total)}</td>
                                                            <td>
                                                                <span className={`status-pill status-${status}`}>
                                                                    {txn.status || "Escrow"}
                                                                </span>
                                                            </td>
                                                        </tr>
                                                    );
                                                })
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>

                        {/* Side cards */}
                        <aside className="admin-dashboard-side-col">
                            <div className="admin-side-card">
                                <h3>Escrow & Payouts</h3>
                                <p className="admin-side-meta">Money and review counts.</p>
                                <div className="admin-kv-list">
                                    <div className="admin-kv-row">
                                        <span>Held in Escrow</span>
                                        <strong>{formatINR(escrowTotal)}</strong>
                                    </div>
                                    <div className="admin-kv-row">
                                        <span>Settled Payouts</span>
                                        <strong>{formatINR(settledTotal)}</strong>
                                    </div>
                                    <div className="admin-kv-row">
                                        <span>Pending Artworks</span>
                                        <strong>{pendingArtworks}</strong>
                                    </div>
                                    <div className="admin-kv-row">
                                        <span>Categories</span>
                                        <strong>{categories.length || 6}</strong>
                                    </div>
                                </div>
                            </div>

                            <div className="admin-side-card">
                                <h3>Artist Verification Queue</h3>
                                <p className="admin-side-meta">
                                    {pendingArtists.length} artist(s) waiting.
                                </p>
                                {pendingArtists.length === 0 ? (
                                    <p className="admin-side-meta">No pending approvals.</p>
                                ) : (
                                    pendingArtists.slice(0, 4).map((artist, i) => (
                                        <div className="admin-mini-item" key={artist.email || i}>
                                            <div>
                                                <strong>{artist.name || artist.fullName || "Artist"}</strong>
                                                <small>{artist.artType || artist.category || "Art"}</small>
                                            </div>
                                            <span className="status-pill status-pending">Pending</span>
                                        </div>
                                    ))
                                )}
                            </div>

                            <div className="admin-side-card">
                                <h3>Quick Links</h3>
                                <p className="admin-side-meta">Open admin pages.</p>
                                <div className="admin-side-actions">
                                    <Link to="/artist-approval" className="admin-side-link">
                                        <span>Approve Artists</span>
                                        <span>→</span>
                                    </Link>
                                    <Link to="/admin/categories" className="admin-side-link">
                                        <span>Categories</span>
                                        <span>→</span>
                                    </Link>
                                    <Link to="/admin/orders" className="admin-side-link">
                                        <span>All Orders</span>
                                        <span>→</span>
                                    </Link>
                                    <Link to="/admin/transactions" className="admin-side-link">
                                        <span>Transactions</span>
                                        <span>→</span>
                                    </Link>
                                </div>
                            </div>
                        </aside>
                    </div>
                </section>

                <footer className="admin-footer">
                    © 2026 Kalakriti. All rights reserved.
                </footer>
            </main>
        </div>
    );
}

export default AdminDashboard;