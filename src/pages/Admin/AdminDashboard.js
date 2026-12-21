
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
    const navigate = useNavigate();

    const [activeTab, setActiveTab] = useState("Dashboard");
    const [menuOpen, setMenuOpen] = useState(false);
    const [newCategory, setNewCategory] = useState("");
    const [categories, setCategories] = useState([]);

    const menuItems = [
        { name: "Dashboard", icon: "⌂" },
        { name: "Artist Approval", icon: "✧" },
        { name: "Categories", icon: "▦" },
        { name: "Orders", icon: "▤" },
        { name: "Transactions", icon: "₹" },
        { name: "All Users", icon: "♙" },
    ];

    function changeTab(name) {
        setActiveTab(name);
        setMenuOpen(false);
    }

    function addCategory(e) {
        e.preventDefault();

        if (!newCategory.trim()) return;

        setCategories([...categories, newCategory.trim()]);
        setNewCategory("");
    }

    function deleteCategory(category) {
        setCategories(categories.filter((item) => item !== category));
    }

    function renderContent() {
        if (activeTab === "Dashboard") {
            return (
                <>
                    <div className="admin-welcome">
                        <div>
                            <p className="admin-eyebrow">ADMINISTRATION</p>
                            <h1>Welcome to Kalakriti</h1>
                            <p>Manage your art marketplace from one place.</p>
                        </div>
                        <div className="admin-welcome-icon">✦</div>
                    </div>

                    <h2 className="admin-section-title">Overview</h2>

                    <div className="admin-stats">
                        {[
                            ["Total Buyers", "♙"],
                            ["Total Artists", "✧"],
                            ["Total Artworks", "▧"],
                            ["Platform Revenue", "₹"],
                        ].map(([label, icon]) => (
                            <div className="admin-stat-card" key={label}>
                                <div className="admin-stat-icon">{icon}</div>
                                <p>{label}</p>
                                <h2>—</h2>
                                <span>Available after backend connection</span>
                            </div>
                        ))}
                    </div>

                    <div className="admin-empty-card">
                        <div className="admin-empty-icon">✦</div>
                        <h3>Your dashboard is ready</h3>
                        <p>
                            Your marketplace activity and statistics will appear here
                            after connecting the backend.
                        </p>
                    </div>
                </>
            );
        }

        if (activeTab === "Categories") {
            return (
                <div className="admin-panel">
                    <h2>Manage Categories</h2>
                    <p className="admin-description">
                        Add and manage artwork categories.
                    </p>

                    <form className="admin-category-form" onSubmit={addCategory}>
                        <input
                            type="text"
                            placeholder="Enter category name"
                            value={newCategory}
                            onChange={(e) => setNewCategory(e.target.value)}
                        />
                        <button type="submit">+ Add Category</button>
                    </form>

                    {categories.length === 0 ? (
                        <div className="admin-empty-card">
                            <div className="admin-empty-icon">▦</div>
                            <h3>No categories added yet</h3>
                            <p>Categories you add here will appear in this list.</p>
                        </div>
                    ) : (
                        <div className="admin-category-list">
                            {categories.map((category) => (
                                <div className="admin-category-item" key={category}>
                                    <span>{category}</span>
                                    <button onClick={() => deleteCategory(category)}>
                                        Delete
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}

                    <p className="admin-note">
                        Note: These changes are temporary and will reset when the page
                        reloads. Backend integration is needed to save them permanently.
                    </p>
                </div>
            );
        }

        const descriptions = {
            "Artist Approval": "Review and approve artist registration requests.",
            Orders: "View and manage customer orders.",
            Transactions: "View marketplace payment and transaction details.",
            "All Users": "View registered buyers and artists.",
        };

        return (
            <div className="admin-panel">
                <h2>{activeTab}</h2>
                <p className="admin-description">{descriptions[activeTab]}</p>

                <div className="admin-empty-card">
                    <div className="admin-empty-icon">✧</div>
                    <h3>No data available yet</h3>
                    <p>
                        {activeTab} information will appear here after the backend
                        is connected.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="admin-layout">
            {menuOpen && (
                <div
                    className="admin-overlay"
                    onClick={() => setMenuOpen(false)}
                />
            )}

            <aside className={`admin-sidebar ${menuOpen ? "open" : ""}`}>
                <div className="admin-brand">
                    <h2>KALAKRITI</h2>
                    <span>ADMIN PANEL</span>
                </div>

                <p className="admin-menu-label">MENU</p>

                <nav className="admin-navigation">
                    {menuItems.map((item) => (
                        <button
                            key={item.name}
                            className={
                                activeTab === item.name
                                    ? "admin-nav-link active"
                                    : "admin-nav-link"
                            }
                            onClick={() => changeTab(item.name)}
                        >
                            <span className="admin-nav-icon">{item.icon}</span>
                            {item.name}
                            {activeTab === item.name && (
                                <span className="admin-nav-arrow">›</span>
                            )}
                        </button>
                    ))}
                </nav>

                <div className="admin-sidebar-bottom">
                    <div className="admin-profile">
                        <div className="admin-avatar">A</div>
                        <div>
                            <strong>Administrator</strong>
                            <span>Admin Account</span>
                        </div>
                    </div>


                    <button
                        className="admin-logout"
                        onClick={() => {
                            sessionStorage.removeItem("kalakritiRole");
                            navigate("/login", { replace: true });
                        }}
                    >
                        <span>↪</span> Logout
                    </button>

                </div>
            </aside>

            <main className="admin-main">
                <header className="admin-topbar">
                    <button
                        className="admin-menu-toggle"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle navigation"
                    >
                        ☰
                    </button>

                    <div>
                        <p>Kalakriti / Admin</p>
                        <h3>{activeTab}</h3>
                    </div>

                    <div className="admin-topbar-right">
                        <span className="admin-status-dot" />
                        Admin
                    </div>
                </header>

                <section className="admin-content">
                    {renderContent()}
                </section>

                <footer className="admin-footer">
                    © 2026 Kalakriti. All rights reserved.
                </footer>
            </main>
        </div>
    );
}

export default AdminDashboard;
