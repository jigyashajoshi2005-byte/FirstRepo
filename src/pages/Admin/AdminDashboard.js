import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AdminDashboard() {
    const navigate = useNavigate();
    const [tab, setTab] = useState('dashboard');

    // 1. Artists waiting for approval
    const [artists, setArtists] = useState([
        { id: 1, name: "Soyli Saha", email: "soyli@gmail.com", style: "Madhubani", status: "Pending" },
        { id: 2, name: "Bhaskar Chitrakar", email: "bhaskar@gmail.com", style: "Abstract", status: "Pending" },
        { id: 3, name: "Aarav Mehta", email: "aarav@gmail.com", style: "Landscape", status: "Approved" },
    ]);

    // 2. Art categories
    const [categories, setCategories] = useState([
        "Abstract", "Portrait", "Landscape", "Pop Art", "Cubism", "Madhubani"
    ]);
    const [newCat, setNewCat] = useState('');

    // 3. Orders & transactions
    const orders = [
        { id: "ORD-101", buyer: "Mayur S.", art: "Colors of Dawn", amount: 18000, payment: "Paid", status: "Delivered" },
        { id: "ORD-102", buyer: "Leeladhar G.", art: "Mriga Van Shobha", amount: 3899, payment: "Paid", status: "Shipped" },
        { id: "ORD-103", buyer: "Priya K.", art: "Silent Gaze", amount: 12000, payment: "Paid", status: "Processing" },
    ];

    // 4. All users
    const users = [
        { id: 1, name: "Mayur S.", email: "mayur@gmail.com", role: "Buyer" },
        { id: 2, name: "Leeladhar G.", email: "leeladhar@gmail.com", role: "Buyer" },
        { id: 3, name: "Aarav Mehta", email: "aarav@gmail.com", role: "Artist" },
        { id: 4, name: "Meera Joshi", email: "meera@gmail.com", role: "Artist" },
    ];

    function updateArtist(id, newStatus) {
        setArtists(artists.map((a) => (a.id === id ? { ...a, status: newStatus } : a)));
    }

    function addCategory(e) {
        e.preventDefault();
        if (!newCat.trim()) return;
        setCategories([...categories, newCat.trim()]);
        setNewCat('');
    }

    function deleteCategory(name) {
        setCategories(categories.filter((c) => c !== name));
    }

    return (
        <div className="adm-wrap">
            {/* Top Bar */}
            <div className="adm-top">
                <h2>KALAKRITI · Admin Panel</h2>
                <button className="adm-logout" onClick={() => navigate('/login')}>
                    Logout
                </button>
            </div>

            {/* Navigation Tabs */}
            <div className="adm-tabs">
                <button className={tab === 'dashboard' ? 'chip active' : 'chip'} onClick={() => setTab('dashboard')}>
                    Dashboard
                </button>
                <button className={tab === 'artists' ? 'chip active' : 'chip'} onClick={() => setTab('artists')}>
                    Approve Artists
                </button>
                <button className={tab === 'categories' ? 'chip active' : 'chip'} onClick={() => setTab('categories')}>
                    Manage Categories
                </button>
                <button className={tab === 'orders' ? 'chip active' : 'chip'} onClick={() => setTab('orders')}>
                    Orders & Transactions
                </button>
                <button className={tab === 'users' ? 'chip active' : 'chip'} onClick={() => setTab('users')}>
                    All Users
                </button>
            </div>

            {/* 1. DASHBOARD SUMMARY */}
            {tab === 'dashboard' && (
                <div className="adm-cards">
                    <div className="adm-card">
                        <p>Total Buyers</p>
                        <h3>124</h3>
                    </div>
                    <div className="adm-card">
                        <p>Total Artists</p>
                        <h3>{artists.length}</h3>
                    </div>
                    <div className="adm-card">
                        <p>Total Artworks</p>
                        <h3>18</h3>
                    </div>
                    <div className="adm-card">
                        <p>Platform Revenue</p>
                        <h3>₹33,899</h3>
                    </div>
                </div>
            )}

            {/* 2. APPROVE / REJECT ARTISTS */}
            {tab === 'artists' && (
                <div className="adm-box">
                    <h3>Artist Verification Requests</h3>
                    <table className="adm-table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Art Style</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {artists.map((a) => (
                                <tr key={a.id}>
                                    <td>{a.name}</td>
                                    <td>{a.email}</td>
                                    <td>{a.style}</td>
                                    <td><strong>{a.status}</strong></td>
                                    <td>
                                        <button className="adm-btn ok" onClick={() => updateArtist(a.id, 'Approved')}>
                                            Approve
                                        </button>
                                        <button className="adm-btn no" onClick={() => updateArtist(a.id, 'Rejected')}>
                                            Reject
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* 3. MANAGE CATEGORIES */}
            {tab === 'categories' && (
                <div className="adm-box">
                    <h3>Manage Art Categories</h3>

                    <form className="adm-form" onSubmit={addCategory}>
                        <input
                            type="text"
                            placeholder="Enter new category (e.g. Oil Painting)"
                            value={newCat}
                            onChange={(e) => setNewCat(e.target.value)}
                        />
                        <button type="submit" className="adm-btn ok">Add Category</button>
                    </form>

                    <table className="adm-table">
                        <thead>
                            <tr>
                                <th>Category Name</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {categories.map((cat) => (
                                <tr key={cat}>
                                    <td>{cat}</td>
                                    <td>
                                        <button className="adm-btn no" onClick={() => deleteCategory(cat)}>
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* 4. ORDERS & TRANSACTIONS */}
            {tab === 'orders' && (
                <div className="adm-box">
                    <h3>All Orders & Transactions</h3>
                    <table className="adm-table">
                        <thead>
                            <tr>
                                <th>Order ID</th>
                                <th>Buyer</th>
                                <th>Artwork</th>
                                <th>Amount</th>
                                <th>Payment</th>
                                <th>Order Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.map((o) => (
                                <tr key={o.id}>
                                    <td>{o.id}</td>
                                    <td>{o.buyer}</td>
                                    <td>{o.art}</td>
                                    <td>₹{o.amount.toLocaleString('en-IN')}</td>
                                    <td>{o.payment}</td>
                                    <td>{o.status}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* 5. ALL USERS */}
            {tab === 'users' && (
                <div className="adm-box">
                    <h3>Registered Users</h3>
                    <table className="adm-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Role</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((u) => (
                                <tr key={u.id}>
                                    <td>{u.id}</td>
                                    <td>{u.name}</td>
                                    <td>{u.email}</td>
                                    <td>{u.role}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default AdminDashboard;