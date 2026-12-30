import React, { useState } from "react";
import AdminSidebar from "./AdminSidebar";
import AdminTopbar from "./AdminTopbar";

function FeedbackPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedMsg, setSelectedMsg] = useState(null);
  const [adminNote, setAdminNote] = useState("");

  // Reads messages submitted from your Contact Form
  const [messages, setMessages] = useState(() => {
    return (
      JSON.parse(localStorage.getItem("contactMessages")) ||
      JSON.parse(localStorage.getItem("feedback")) ||
      []
    );
  });

  const totalCount = messages.length;
  const unreadCount = messages.filter(
    (m) => (m.status || "Pending").toLowerCase() === "pending"
  ).length;
  const resolvedCount = messages.filter(
    (m) => (m.status || "").toLowerCase() === "resolved"
  ).length;

  const filteredMessages = messages.filter((item) => {
    const q = searchQuery.toLowerCase();
    const name = (item.name || item.userName || "").toLowerCase();
    const email = (item.email || "").toLowerCase();
    const subject = (item.subject || "").toLowerCase();
    const message = (item.message || "").toLowerCase();
    const id = (item.id || "").toLowerCase();

    const matchesSearch =
      id.includes(q) ||
      name.includes(q) ||
      email.includes(q) ||
      subject.includes(q) ||
      message.includes(q);

    const status = (item.status || "Pending").toLowerCase();
    const matchesStatus =
      statusFilter === "All" || status === statusFilter.toLowerCase();

    return matchesSearch && matchesStatus;
  });

  function updateMessageStatus(id, newStatus, replyNote) {
    const updated = messages.map((item) =>
      item.id === id
        ? {
            ...item,
            status: newStatus,
            adminReply:
              replyNote !== undefined ? replyNote : item.adminReply || "",
          }
        : item
    );

    setMessages(updated);
    localStorage.setItem("contactMessages", JSON.stringify(updated));

    if (selectedMsg && selectedMsg.id === id) {
      setSelectedMsg({
        ...selectedMsg,
        status: newStatus,
        adminReply:
          replyNote !== undefined
            ? replyNote
            : selectedMsg.adminReply || "",
      });
    }
  }

  function deleteMessage(id) {
    const updated = messages.filter((item) => item.id !== id);
    setMessages(updated);
    localStorage.setItem("contactMessages", JSON.stringify(updated));
    if (selectedMsg && selectedMsg.id === id) setSelectedMsg(null);
  }

  function openModal(item) {
    setSelectedMsg(item);
    setAdminNote(item.adminReply || "");
  }

  function getStatusClass(status) {
    const s = (status || "pending").toLowerCase();
    if (s === "reviewed") return "fb-status-reviewed";
    if (s === "resolved") return "fb-status-resolved";
    return "fb-status-pending";
  }

  return (
    <div className="admin-layout">
      <AdminSidebar
        activeTab="Feedback"
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />

      <div className="admin-main">
        <AdminTopbar
          pageTitle="Feedback"
          menuOpen={menuOpen}
          setMenuOpen={setMenuOpen}
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
        />

        <main className="admin-content">
          {/* Summary Cards */}
          <div className="fb-stats-grid">
            <div className="fb-stat-card">
              <span className="fb-stat-label">Total Messages</span>
              <strong className="fb-stat-value">{totalCount}</strong>
              <span className="fb-stat-sub">From contact form</span>
            </div>

            <div className="fb-stat-card">
              <span className="fb-stat-label">Pending</span>
              <strong className="fb-stat-value">{unreadCount}</strong>
              <span className="fb-stat-sub">Awaiting review</span>
            </div>

            <div className="fb-stat-card">
              <span className="fb-stat-label">Resolved</span>
              <strong className="fb-stat-value">{resolvedCount}</strong>
              <span className="fb-stat-sub">Handled by admin</span>
            </div>
          </div>

          {/* Messages Table Panel */}
          <div className="admin-panel">
            <div className="fb-header-row">
              <div>
                <h2>Feedback & Inquiries</h2>
                <p className="admin-description">
                  View and manage messages submitted through the Contact Us form.
                </p>
              </div>

              <div className="fb-filter-wrap">
                <label htmlFor="fbStatusFilter">Status:</label>
                <select
                  id="fbStatusFilter"
                  className="fb-select"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="All">All Statuses</option>
                  <option value="Pending">Pending</option>
                  <option value="Reviewed">Reviewed</option>
                  <option value="Resolved">Resolved</option>
                </select>
              </div>
            </div>

            <div className="admin-table-wrap">
              <table className="admin-table fb-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Subject</th>
                    <th>Message</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredMessages.length === 0 ? (
                    <tr>
                      <td colSpan="8" className="fb-empty-row">
                        <strong>No messages yet</strong> — Messages submitted
                        from the Contact Us form will appear here.
                      </td>
                    </tr>
                  ) : (
                    filteredMessages.map((item, index) => {
                      const status = item.status || "Pending";
                      const rowId =
                        item.id || `MSG-${String(index + 1).padStart(3, "0")}`;
                      return (
                        <tr key={rowId}>
                          <td className="fb-id">{rowId}</td>
                          <td>{item.name || item.userName || "Guest"}</td>
                          <td>{item.email || "—"}</td>
                          <td>{item.subject || "General Inquiry"}</td>
                          <td className="fb-message">{item.message || "—"}</td>
                          <td>
                            <span
                              className={`fb-status-pill ${getStatusClass(
                                status
                              )}`}
                            >
                              {status}
                            </span>
                          </td>
                          <td>{item.date || "—"}</td>
                          <td>
                            <div className="fb-actions">
                              <button
                                type="button"
                                className="btn-fb-view"
                                onClick={() => openModal({ ...item, id: rowId })}
                              >
                                View
                              </button>
                              {status.toLowerCase() !== "resolved" && (
                                <button
                                  type="button"
                                  className="btn-fb-resolve"
                                  onClick={() =>
                                    updateMessageStatus(rowId, "Resolved")
                                  }
                                >
                                  Resolve
                                </button>
                              )}
                              <button
                                type="button"
                                className="btn-fb-delete"
                                onClick={() => deleteMessage(rowId)}
                              >
                                Delete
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

          {/* Message Detail Modal */}
          {selectedMsg && (
            <div
              className="fb-modal-overlay"
              onClick={() => setSelectedMsg(null)}
            >
              <div
                className="fb-modal-card"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="fb-modal-header">
                  <h3>Message — {selectedMsg.id}</h3>
                  <button
                    type="button"
                    className="fb-modal-close"
                    onClick={() => setSelectedMsg(null)}
                  >
                    ✕
                  </button>
                </div>

                <div className="fb-modal-body">
                  <div className="fb-detail-row">
                    <span>Name:</span>
                    <strong>
                      {selectedMsg.name || selectedMsg.userName || "Guest"}
                    </strong>
                  </div>
                  <div className="fb-detail-row">
                    <span>Email:</span>
                    <strong>{selectedMsg.email || "—"}</strong>
                  </div>
                  <div className="fb-detail-row">
                    <span>Subject:</span>
                    <strong>{selectedMsg.subject || "General Inquiry"}</strong>
                  </div>
                  <div className="fb-detail-row">
                    <span>Status:</span>
                    <strong>{selectedMsg.status || "Pending"}</strong>
                  </div>
                  <div className="fb-detail-row">
                    <span>Date:</span>
                    <strong>{selectedMsg.date || "—"}</strong>
                  </div>
                  <div className="fb-detail-block">
                    <span>Message:</span>
                    <p>{selectedMsg.message || "—"}</p>
                  </div>

                  <div className="fb-detail-block">
                    <label htmlFor="adminReplyNote">Admin Note</label>
                    <textarea
                      id="adminReplyNote"
                      rows="3"
                      className="fb-textarea"
                      placeholder="Add internal note..."
                      value={adminNote}
                      onChange={(e) => setAdminNote(e.target.value)}
                    />
                  </div>

                  <div className="fb-modal-actions">
                    <button
                      type="button"
                      className="btn-fb-view"
                      onClick={() =>
                        updateMessageStatus(
                          selectedMsg.id,
                          "Reviewed",
                          adminNote
                        )
                      }
                    >
                      Mark Reviewed
                    </button>
                    <button
                      type="button"
                      className="btn-fb-resolve"
                      onClick={() =>
                        updateMessageStatus(
                          selectedMsg.id,
                          "Resolved",
                          adminNote
                        )
                      }
                    >
                      Save & Resolve
                    </button>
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

export default FeedbackPage;