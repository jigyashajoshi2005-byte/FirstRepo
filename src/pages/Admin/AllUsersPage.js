import React, { useState } from "react";
import AdminSidebar from "./AdminSidebar";
import AdminTopbar from "./AdminTopbar";

function AllUsersPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedUser, setSelectedUser] = useState(null);

  const [users, setUsers] = useState(() => {
    return JSON.parse(localStorage.getItem("users")) || [];
  });

  const orders = JSON.parse(localStorage.getItem("orders")) || [];

  // Show buyers/users (exclude artists if role is explicitly set)
  const buyers = users.filter(
    (user) => (user.role || "buyer").toLowerCase() !== "artist"
  );

  function getBuyerOrderSummary(user) {
    const userOrders = orders.filter((ord) => {
      const byEmail =
        user.email &&
        ord.buyerEmail &&
        ord.buyerEmail.toLowerCase() === user.email.toLowerCase();
      const byName =
        user.name &&
        (ord.buyerName || ord.buyer || "").toLowerCase() ===
          user.name.toLowerCase();
      return byEmail || byName;
    });

    if (userOrders.length === 0) {
      return {
        paintingsText: user.boughtPaintings || "None",
        paymentDone: user.paymentDone ? "Yes" : "No",
        orderStatus: user.orderStatus || "No Order",
        totalSpent: Number(user.totalSpent) || 0,
      };
    }

    const titles = userOrders
      .map((o) => o.paintingTitle || o.painting)
      .filter(Boolean);

    const anyUnpaid = userOrders.some(
      (o) => (o.paymentStatus || "").toLowerCase() !== "paid"
    );

    const latestStatus =
      userOrders[userOrders.length - 1].status || "Pending";

    const totalSpent = userOrders.reduce(
      (sum, o) => sum + (Number(o.amount || o.price) || 0),
      0
    );

    return {
      paintingsText: titles.length > 0 ? titles.join(", ") : `${userOrders.length} item(s)`,
      paymentDone: anyUnpaid ? "Pending" : "Yes",
      orderStatus: latestStatus,
      totalSpent,
    };
  }

  function isUserActive(user) {
    const s = (user.status || "active").toLowerCase();
    return s === "active" || s === "approved";
  }

  function toggleUserStatus(userEmail, userId) {
    const updatedUsers = users.map((u) => {
      const match =
        (userEmail && u.email === userEmail) || (userId && u.id === userId);
      if (!match) return u;
      const nextStatus = isUserActive(u) ? "inactive" : "active";
      return { ...u, status: nextStatus };
    });

    setUsers(updatedUsers);
    localStorage.setItem("users", JSON.stringify(updatedUsers));

    if (selectedUser && selectedUser.email === userEmail) {
      const nextStatus = isUserActive(selectedUser) ? "inactive" : "active";
      setSelectedUser({ ...selectedUser, status: nextStatus });
    }
  }

  const filteredBuyers = buyers.filter((user) => {
    const q = searchQuery.toLowerCase();
    const id = (user.id || "").toLowerCase();
    const name = (user.name || user.fullName || "").toLowerCase();
    const email = (user.email || "").toLowerCase();
    const summary = getBuyerOrderSummary(user);

    const matchesSearch =
      id.includes(q) ||
      name.includes(q) ||
      email.includes(q) ||
      summary.paintingsText.toLowerCase().includes(q);

    const active = isUserActive(user);
    const matchesStatus =
      statusFilter === "All" ||
      (statusFilter === "Active" && active) ||
      (statusFilter === "Not Active" && !active);

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="admin-layout">
      <AdminSidebar
        activeTab="All Users"
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />

      <div className="admin-main">
        <AdminTopbar
          pageTitle="All Users"
          menuOpen={menuOpen}
          setMenuOpen={setMenuOpen}
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
        />

        <main className="admin-content">
          <div className="admin-panel">
            <div className="users-header-row">
              <div>
                <h2>All Users</h2>
                <p className="admin-description">
                  View registered buyers, account status, purchased paintings,
                  payment status, and order progress.
                </p>
              </div>

              <div className="users-filter-wrap">
                <label htmlFor="userStatusFilter">Status:</label>
                <select
                  id="userStatusFilter"
                  className="users-status-select"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="All">All</option>
                  <option value="Active">Active</option>
                  <option value="Not Active">Not Active</option>
                </select>
              </div>
            </div>

            <div className="admin-table-wrap">
              <table className="admin-table users-table">
                <thead>
                  <tr>
                    <th>User ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Status</th>
                    <th>Buy Paintings</th>
                    <th>Payment Done</th>
                    <th>Order Status</th>
                    <th>Total Spent</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBuyers.length === 0 ? (
                    <tr>
                      <td colSpan="9" className="users-empty-row">
                        <strong>No users found</strong> — Registered buyers will
                        appear here.
                      </td>
                    </tr>
                  ) : (
                    filteredBuyers.map((user, index) => {
                      const active = isUserActive(user);
                      const statusLabel = active ? "Active" : "Not Active";
                      const summary = getBuyerOrderSummary(user);

                      return (
                        <tr key={user.email || user.id || index}>
                          <td className="user-id">
                            {user.id ||
                              `USR-${String(index + 1).padStart(3, "0")}`}
                          </td>
                          <td>{user.name || user.fullName || "Buyer"}</td>
                          <td>{user.email || "—"}</td>
                          <td>
                            <span
                              className={`user-status-pill ${
                                active
                                  ? "user-status-active"
                                  : "user-status-inactive"
                              }`}
                            >
                              {statusLabel}
                            </span>
                          </td>
                          <td className="user-paintings">
                            {summary.paintingsText}
                          </td>
                          <td>
                            <span
                              className={`payment-pill ${
                                summary.paymentDone === "Yes"
                                  ? "payment-yes"
                                  : summary.paymentDone === "Pending"
                                  ? "payment-pending"
                                  : "payment-no"
                              }`}
                            >
                              {summary.paymentDone}
                            </span>
                          </td>
                          <td>
                            <span className="order-badge">
                              {summary.orderStatus}
                            </span>
                          </td>
                          <td className="user-spent">
                            ₹{summary.totalSpent.toLocaleString("en-IN")}
                          </td>
                          <td>
                            <div className="user-actions">
                              <button
                                type="button"
                                className="btn-user-view"
                                onClick={() =>
                                  setSelectedUser({ ...user, ...summary })
                                }
                              >
                                View
                              </button>
                              <button
                                type="button"
                                className={
                                  active
                                    ? "btn-user-deactivate"
                                    : "btn-user-activate"
                                }
                                onClick={() =>
                                  toggleUserStatus(user.email, user.id)
                                }
                              >
                                {active ? "Deactivate" : "Activate"}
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

          {/* Buyer Details Modal */}
          {selectedUser && (
            <div
              className="user-modal-overlay"
              onClick={() => setSelectedUser(null)}
            >
              <div
                className="user-modal-card"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="user-modal-header">
                  <h3>
                    Buyer Details —{" "}
                    {selectedUser.name || selectedUser.fullName || "User"}
                  </h3>
                  <button
                    type="button"
                    className="user-modal-close"
                    onClick={() => setSelectedUser(null)}
                  >
                    ✕
                  </button>
                </div>

                <div className="user-modal-body">
                  <div className="user-detail-row">
                    <span>User ID:</span>
                    <strong>{selectedUser.id || "—"}</strong>
                  </div>
                  <div className="user-detail-row">
                    <span>Email:</span>
                    <strong>{selectedUser.email || "—"}</strong>
                  </div>
                  <div className="user-detail-row">
                    <span>Phone:</span>
                    <strong>{selectedUser.phone || "—"}</strong>
                  </div>
                  <div className="user-detail-row">
                    <span>Account Status:</span>
                    <strong>
                      {isUserActive(selectedUser) ? "Active" : "Not Active"}
                    </strong>
                  </div>
                  <div className="user-detail-row">
                    <span>Buy Paintings:</span>
                    <strong>{selectedUser.paintingsText}</strong>
                  </div>
                  <div className="user-detail-row">
                    <span>Payment Done:</span>
                    <strong>{selectedUser.paymentDone}</strong>
                  </div>
                  <div className="user-detail-row">
                    <span>Order Status:</span>
                    <strong>{selectedUser.orderStatus}</strong>
                  </div>
                  <div className="user-detail-row">
                    <span>Total Spent:</span>
                    <strong>
                      ₹
                      {Number(selectedUser.totalSpent || 0).toLocaleString(
                        "en-IN"
                      )}
                    </strong>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>

        <footer className="admin-footer">
          © 2026 Kalakriti. All rights reserved.
        </footer>
      </div>
    </div>
  );
}

export default AllUsersPage;