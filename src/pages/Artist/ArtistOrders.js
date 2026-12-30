
import React, { useState } from "react";
import ArtistSidebar from "./ArtistSidebar";
import ArtistTopbar from "./ArtistTopbar";

const STORAGE_KEY = "orders";
const tabs = ["All", "Pending", "Shipped", "Delivered"];

function read(key) {
    try {
        return JSON.parse(localStorage.getItem(key));
    } catch {
        return null;
    }
}

function getMyOrders() {
    const all = read(STORAGE_KEY) || [];
    const email = read("currentUser")?.email;

    if (!Array.isArray(all) || !email) return [];

    return all.filter((order) => order.artistEmail === email);
}

function ArtistOrders() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [tab, setTab] = useState("All");
    const [orders, setOrders] = useState(getMyOrders);
    const [selectedId, setSelectedId] = useState(null);

    const q = searchQuery.toLowerCase();

    const visible = orders.filter(
        (o) =>
            (tab === "All" || (o.status || "Pending") === tab) &&
            `${o.id} ${o.artwork} ${o.buyer}`.toLowerCase().includes(q)
    );

    const selected = visible.find((o) => o.id === selectedId);

    const markShipped = (id) => {
        const ship = (o) =>
            o.id === id ? { ...o, status: "Shipped" } : o;

        const updatedOrders = orders.map(ship);
        setOrders(updatedOrders);

        const all = read(STORAGE_KEY) || [];

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(all.map(ship))
        );
    };

    return (
        <div className="ad-layout">

            <ArtistSidebar
                menuOpen={menuOpen}
                setMenuOpen={setMenuOpen}
            />

            <div className="ad-main">

                <ArtistTopbar
                    title="Orders"
                    menuOpen={menuOpen}
                    setMenuOpen={setMenuOpen}
                    searchValue={searchQuery}
                    onSearchChange={setSearchQuery}
                />

                <main className="ad-content">

                    <div className="ad-hero">
                        <h1>My Orders</h1>
                        <p>Track orders for your paintings and manage their delivery.</p>
                    </div>

                    <div className="ao-tabs">
                        {tabs.map((name) => (
                            <button
                                key={name}
                                className={tab === name ? "ao-tab active" : "ao-tab"}
                                onClick={() => setTab(name)}
                            >
                                {name}
                            </button>
                        ))}
                    </div>

                    <div className={selected ? "ao-grid open" : "ao-grid"}>

                        <div className="ad-card ad-table-wrap">

                            <table className="ad-table ao-table">

                                <thead>
                                    <tr>
                                        <th>Order</th>
                                        <th>Artwork</th>
                                        <th>Buyer</th>
                                        <th>Amount</th>
                                        <th>Status</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {visible.length === 0 ? (
                                        <tr>
                                            <td colSpan="6" style={{ textAlign: "center", padding: "30px" }}>
                                                No orders available yet.
                                            </td>
                                        </tr>
                                    ) : (
                                        visible.map((o) => (
                                            <tr key={o.id}>
                                                <td>{o.id}</td>
                                                <td>{o.artwork}</td>
                                                <td>{o.buyer}</td>
                                                <td>₹{o.amount}</td>
                                                <td>
                                                    <span className={`ao-pill ${(o.status || "Pending").toLowerCase()}`}>
                                                        {o.status || "Pending"}
                                                    </span>
                                                </td>
                                                <td>
                                                    <button
                                                        className="ao-view"
                                                        onClick={() => setSelectedId(o.id)}
                                                    >
                                                        View
                                                    </button>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>

                            </table>
                        </div>

                        {selected && (
                            <div className="ad-card">
                                <h2>Order {selected.id}</h2>

                                {[
                                    ["Artwork", selected.artwork],
                                    ["Order date", selected.date],
                                    ["Buyer", selected.buyer],
                                    ["Phone", selected.phone],
                                    ["Delivery address", selected.address],
                                    ["Amount", `₹${selected.amount}`],
                                    ["Payment", selected.payment],
                                ].map(([label, value]) => (
                                    <div className="ao-row" key={label}>
                                        <span>{label}</span>
                                        <strong>{value || "-"}</strong>
                                    </div>
                                ))}

                                {(selected.status || "Pending") === "Pending" && (
                                    <button
                                        className="ad-btn"
                                        onClick={() => markShipped(selected.id)}
                                    >
                                        Mark as Shipped
                                    </button>
                                )}

                                <button
                                    className="ao-view"
                                    onClick={() => setSelectedId(null)}
                                >
                                    Close
                                </button>
                            </div>
                        )}

                    </div>
                </main>

                <footer className="ad-footer">
                    © 2026 Kalakriti. All rights reserved.
                </footer>

            </div>
        </div>
    );
}

export default ArtistOrders;
