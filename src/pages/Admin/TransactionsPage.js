import React, { useState } from "react";
import AdminSidebar from "./AdminSidebar";
import AdminTopbar from "./AdminTopbar";

function TransactionsPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedTxn, setSelectedTxn] = useState(null);

  const [transactions, setTransactions] = useState(() => {
    return JSON.parse(localStorage.getItem("transactions")) || [];
  });

  const formatINR = (amount) =>
    `₹${Number(amount || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  // Summary metrics
  const totalVolume = transactions.reduce(
    (sum, t) => sum + (Number(t.grossAmount) || 0),
    0
  );

  const inEscrow = transactions
    .filter((t) => (t.status || "").toLowerCase() === "pending escrow")
    .reduce((sum, t) => sum + (Number(t.grossAmount) || 0), 0);

  const artistPayouts = transactions
    .filter((t) => (t.status || "").toLowerCase() === "released")
    .reduce((sum, t) => sum + (Number(t.payout) || 0), 0);

  const filteredTransactions = transactions.filter((txn) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      (txn.id || "").toLowerCase().includes(q) ||
      (txn.orderId || "").toLowerCase().includes(q) ||
      (txn.buyer || "").toLowerCase().includes(q) ||
      (txn.artist || "").toLowerCase().includes(q) ||
      (txn.method || "").toLowerCase().includes(q);

    const currentStatus = (txn.status || "Pending Escrow").toLowerCase();
    const matchesStatus =
      statusFilter === "All" || currentStatus === statusFilter.toLowerCase();

    return matchesSearch && matchesStatus;
  });

  function updateTransactionStatus(txnId, newStatus) {
    const updated = transactions.map((txn) =>
      txn.id === txnId ? { ...txn, status: newStatus } : txn
    );
    setTransactions(updated);
    localStorage.setItem("transactions", JSON.stringify(updated));

    if (selectedTxn && selectedTxn.id === txnId) {
      setSelectedTxn({ ...selectedTxn, status: newStatus });
    }
  }

  function getStatusClass(status) {
    const s = (status || "pending escrow").toLowerCase();
    if (s === "released") return "txn-status-released";
    if (s === "refunded") return "txn-status-refunded";
    return "txn-status-escrow";
  }

  return (
    <div className="admin-layout">
      <AdminSidebar
        activeTab="Transactions"
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />

      <div className="admin-main">
        <AdminTopbar
          pageTitle="Transactions"
          menuOpen={menuOpen}
          setMenuOpen={setMenuOpen}
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
        />

        <main className="admin-content">
          {/* Top 3 Summary Cards */}
          <div className="txn-stats-grid">
            <div className="txn-stat-card">
              <span className="txn-stat-label">Total Volume</span>
              <strong className="txn-stat-value">{formatINR(totalVolume)}</strong>
              <span className="txn-stat-sub">Gross marketplace sales</span>
            </div>

            <div className="txn-stat-card">
              <span className="txn-stat-label">In Escrow</span>
              <strong className="txn-stat-value">{formatINR(inEscrow)}</strong>
              <span className="txn-stat-sub">Held pending delivery</span>
            </div>

            <div className="txn-stat-card">
              <span className="txn-stat-label">Artist Payouts</span>
              <strong className="txn-stat-value">
                {formatINR(artistPayouts)}
              </strong>
              <span className="txn-stat-sub">Disbursed to creators</span>
            </div>
          </div>

          {/* Transactions Table Panel */}
          <div className="admin-panel">
            <div className="txn-header-row">
              <div>
                <h2>Transactions</h2>
                <p className="admin-description">
                  Monitor financial transactions, platform fees, escrow holdings,
                  and payouts.
                </p>
              </div>

              <div className="txn-filter-wrap">
                <label htmlFor="txnStatusFilter">Status:</label>
                <select
                  id="txnStatusFilter"
                  className="txn-status-select"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="All">All Statuses</option>
                  <option value="Pending Escrow">Pending Escrow</option>
                  <option value="Released">Released</option>
                  <option value="Refunded">Refunded</option>
                </select>
              </div>
            </div>

            <div className="admin-table-wrap">
              <table className="admin-table txn-table">
                <thead>
                  <tr>
                    <th>Txn ID</th>
                    <th>Order ID</th>
                    <th>Buyer</th>
                    <th>Artist</th>
                    <th>Gross Amount</th>
                    <th>Platform Fee</th>
                    <th>Payout</th>
                    <th>Method</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTransactions.length === 0 ? (
                    <tr>
                      <td colSpan="11" className="txn-empty-row">
                        <strong>No transactions</strong> — Financial transactions
                        will appear here once orders are placed.
                      </td>
                    </tr>
                  ) : (
                    filteredTransactions.map((txn, index) => {
                      const gross = Number(txn.grossAmount) || 0;
                      const fee =
                        txn.platformFee !== undefined
                          ? Number(txn.platformFee)
                          : gross * 0.1;
                      const payout =
                        txn.payout !== undefined
                          ? Number(txn.payout)
                          : gross - fee;
                      const status = txn.status || "Pending Escrow";

                      return (
                        <tr key={txn.id || index}>
                          <td className="txn-id">
                            {txn.id ||
                              `TXN-${String(index + 1).padStart(3, "0")}`}
                          </td>
                          <td>{txn.orderId || "—"}</td>
                          <td>{txn.buyer || "—"}</td>
                          <td>{txn.artist || "—"}</td>
                          <td>{formatINR(gross)}</td>
                          <td>{formatINR(fee)}</td>
                          <td className="txn-payout">{formatINR(payout)}</td>
                          <td>{txn.method || "UPI"}</td>
                          <td>
                            <span
                              className={`txn-status-pill ${getStatusClass(
                                status
                              )}`}
                            >
                              {status}
                            </span>
                          </td>
                          <td>{txn.date || "—"}</td>
                          <td>
                            <div className="txn-actions">
                              <button
                                type="button"
                                className="btn-txn-view"
                                onClick={() => setSelectedTxn(txn)}
                              >
                                View
                              </button>
                              {status.toLowerCase() === "pending escrow" && (
                                <button
                                  type="button"
                                  className="btn-txn-release"
                                  onClick={() =>
                                    updateTransactionStatus(txn.id, "Released")
                                  }
                                >
                                  Release Payout
                                </button>
                              )}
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

          {/* Transaction Details Modal */}
          {selectedTxn && (
            <div
              className="txn-modal-overlay"
              onClick={() => setSelectedTxn(null)}
            >
              <div
                className="txn-modal-card"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="txn-modal-header">
                  <h3>Transaction Details — {selectedTxn.id}</h3>
                  <button
                    type="button"
                    className="txn-modal-close"
                    onClick={() => setSelectedTxn(null)}
                  >
                    ✕
                  </button>
                </div>

                <div className="txn-modal-body">
                  <div className="txn-detail-row">
                    <span>Order ID:</span>
                    <strong>{selectedTxn.orderId || "—"}</strong>
                  </div>
                  <div className="txn-detail-row">
                    <span>Buyer:</span>
                    <strong>{selectedTxn.buyer || "—"}</strong>
                  </div>
                  <div className="txn-detail-row">
                    <span>Artist:</span>
                    <strong>{selectedTxn.artist || "—"}</strong>
                  </div>
                  <div className="txn-detail-row">
                    <span>Gross Amount:</span>
                    <strong>{formatINR(selectedTxn.grossAmount)}</strong>
                  </div>
                  <div className="txn-detail-row">
                    <span>Platform Fee:</span>
                    <strong>{formatINR(selectedTxn.platformFee)}</strong>
                  </div>
                  <div className="txn-detail-row">
                    <span>Artist Payout:</span>
                    <strong>{formatINR(selectedTxn.payout)}</strong>
                  </div>
                  <div className="txn-detail-row">
                    <span>Payment Method:</span>
                    <strong>{selectedTxn.method || "UPI"}</strong>
                  </div>
                  <div className="txn-detail-row">
                    <span>Status:</span>
                    <strong>{selectedTxn.status || "Pending Escrow"}</strong>
                  </div>
                  <div className="txn-detail-row">
                    <span>Date:</span>
                    <strong>{selectedTxn.date || "—"}</strong>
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

export default TransactionsPage;