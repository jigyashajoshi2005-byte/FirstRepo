import React, { useState } from "react";
import AdminSidebar from "./AdminSidebar";
import AdminTopbar from "./AdminTopbar";

function OrdersPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedOrder, setSelectedOrder] = useState(null);

  const [orders, setOrders] = useState(() => {
    return JSON.parse(localStorage.getItem("orders")) || [];
  });

  const filteredOrders = orders.filter((order) => {
    const q = searchQuery.toLowerCase();
    const id = (order.id || "").toLowerCase();
    const painting = (order.paintingTitle || order.painting || "").toLowerCase();
    const buyer = (order.buyerName || order.buyer || "").toLowerCase();
    const artist = (order.artistName || order.artist || "").toLowerCase();

    const matchesSearch =
      id.includes(q) ||
      painting.includes(q) ||
      buyer.includes(q) ||
      artist.includes(q);

    const currentStatus = (order.status || "Pending").toLowerCase();
    const matchesStatus =
      statusFilter === "All" || currentStatus === statusFilter.toLowerCase();

    return matchesSearch && matchesStatus;
  });

  function updateOrderStatus(orderId, newStatus) {
    const updatedOrders = orders.map((order) =>
      order.id === orderId ? { ...order, status: newStatus } : order
    );
    setOrders(updatedOrders);
    localStorage.setItem("orders", JSON.stringify(updatedOrders));

    if (selectedOrder && selectedOrder.id === orderId) {
      setSelectedOrder({ ...selectedOrder, status: newStatus });
    }
  }

  function getStatusClass(status) {
    const s = (status || "pending").toLowerCase();
    if (s === "delivered" || s === "completed") return "order-status-delivered";
    if (s === "shipped") return "order-status-shipped";
    if (s === "cancelled") return "order-status-cancelled";
    return "order-status-pending";
  }

  return (
    <div className="admin-layout">
      <AdminSidebar
        activeTab="Orders"
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />

      <div className="admin-main">
        <AdminTopbar
          pageTitle="Orders"
          menuOpen={menuOpen}
          setMenuOpen={setMenuOpen}
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
        />

        <main className="admin-content">
          <div className="admin-panel">
            <div className="orders-header-row">
              <div>
                <h2>All Orders</h2>
                <p className="admin-description">
                  Track, manage, and view all buyer purchases and order fulfillments.
                </p>
              </div>

              <div className="orders-filter-wrap">
                <label htmlFor="orderStatusFilter">Status:</label>
                <select
                  id="orderStatusFilter"
                  className="orders-status-select"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="All">All</option>
                  <option value="Pending">Pending</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Delivered">Delivered</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
            </div>

            <div className="admin-table-wrap">
              <table className="admin-table orders-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Painting</th>
                    <th>Buyer</th>
                    <th>Artist</th>
                    <th>Amount</th>
                    <th>Payment</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.length === 0 ? (
                    <tr>
                      <td colSpan="8" className="orders-empty-row">
                        <strong>No orders found</strong> — Orders will appear here once buyers make a purchase.
                      </td>
                    </tr>
                  ) : (
                    filteredOrders.map((order, index) => {
                      const status = order.status || "Pending";
                      return (
                        <tr key={order.id || index}>
                          <td className="order-id">
                            {order.id || `ORD-${String(index + 1).padStart(3, "0")}`}
                          </td>
                          <td>{order.paintingTitle || order.painting || "Untitled Artwork"}</td>
                          <td>{order.buyerName || order.buyer || "Buyer"}</td>
                          <td>{order.artistName || order.artist || "Artist"}</td>
                          <td className="order-amount">
                            ₹{Number(order.amount || order.price || 0).toLocaleString("en-IN")}
                          </td>
                          <td>
                            <span className="payment-badge">
                              {order.paymentStatus || "Paid"}
                            </span>
                          </td>
                          <td>
                            <span className={`order-status-pill ${getStatusClass(status)}`}>
                              {status}
                            </span>
                          </td>
                          <td>
                            <div className="order-actions">
                              <button
                                type="button"
                                className="btn-order-view"
                                onClick={() => setSelectedOrder(order)}
                              >
                                View
                              </button>
                              <select
                                className="order-action-select"
                                value={status}
                                onChange={(e) =>
                                  updateOrderStatus(order.id, e.target.value)
                                }
                              >
                                <option value="Pending">Pending</option>
                                <option value="Shipped">Shipped</option>
                                <option value="Delivered">Delivered</option>
                                <option value="Cancelled">Cancelled</option>
                              </select>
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

          {selectedOrder && (
            <div className="order-modal-overlay" onClick={() => setSelectedOrder(null)}>
              <div className="order-modal-card" onClick={(e) => e.stopPropagation()}>
                <div className="order-modal-header">
                  <h3>Order Details — {selectedOrder.id}</h3>
                  <button
                    type="button"
                    className="order-modal-close"
                    onClick={() => setSelectedOrder(null)}
                  >
                    ✕
                  </button>
                </div>

                <div className="order-modal-body">
                  <div className="order-detail-row">
                    <span>Painting:</span>
                    <strong>{selectedOrder.paintingTitle || selectedOrder.painting || "—"}</strong>
                  </div>
                  <div className="order-detail-row">
                    <span>Buyer:</span>
                    <strong>{selectedOrder.buyerName || selectedOrder.buyer || "—"}</strong>
                  </div>
                  <div className="order-detail-row">
                    <span>Shipping Address:</span>
                    <strong>{selectedOrder.address || "—"}</strong>
                  </div>
                  <div className="order-detail-row">
                    <span>Artist:</span>
                    <strong>{selectedOrder.artistName || selectedOrder.artist || "—"}</strong>
                  </div>
                  <div className="order-detail-row">
                    <span>Order Date:</span>
                    <strong>{selectedOrder.date || "—"}</strong>
                  </div>
                  <div className="order-detail-row">
                    <span>Amount:</span>
                    <strong>
                      ₹{Number(selectedOrder.amount || selectedOrder.price || 0).toLocaleString("en-IN")}
                    </strong>
                  </div>
                  <div className="order-detail-row">
                    <span>Payment Status:</span>
                    <strong>{selectedOrder.paymentStatus || "Paid"}</strong>
                  </div>
                  <div className="order-detail-row">
                    <span>Delivery Status:</span>
                    <strong>{selectedOrder.status || "Pending"}</strong>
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

export default OrdersPage;