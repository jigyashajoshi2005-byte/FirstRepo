import React, { useState } from "react";
import BuyerSidebar from "./BuyerSidebar";
import BuyerTopbar from "./BuyerTopbar";


const read = (key, fallback) => JSON.parse(localStorage.getItem(key)) || fallback;
const emptyPassword = { current: "", next: "", confirm: "" };

function BuyerProfile() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [profile, setProfile] = useState(() => read("currentUser", {}));
  const [password, setPassword] = useState(emptyPassword);
  const [notice, setNotice] = useState("");
  const [message, setMessage] = useState("");

  const name = profile.fullName || profile.name || "Buyer";

  const saveUser = (updated) => {
    localStorage.setItem("currentUser", JSON.stringify(updated));
    const users = read("users", []).map((u) =>
      u.email === updated.email ? { ...u, ...updated } : u
    );
    localStorage.setItem("users", JSON.stringify(users));
    setProfile(updated);
  };

  const handleEdit = () => {
    if (!profile.email) {
      setNotice("Please log in first.");
      return;
    }
    if (editing) {
      saveUser(profile);
      setNotice("Profile saved.");
    } else {
      setNotice("");
    }
    setEditing(!editing);
  };

  const handlePassword = (e) => {
    e.preventDefault();
    const user = read("users", []).find((u) => u.email === profile.email);
    const strong = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

    if (!user || user.password !== password.current) {
      setMessage("Current password is incorrect.");
    } else if (!strong.test(password.next)) {
      setMessage("Use 8+ characters with A, a, a number and a symbol.");
    } else if (password.next !== password.confirm) {
      setMessage("New passwords do not match.");
    } else {
      saveUser({ ...profile, password: password.next });
      setPassword(emptyPassword);
      setMessage("Password updated.");
    }
  };

  const field = (key, label, full) => (
    <label className={full ? "bp-full" : ""}>
      {label}
      <input
        value={profile[key] || ""}
        onChange={(e) => setProfile({ ...profile, [key]: e.target.value })}
        readOnly={!editing || key === "email"}
      />
    </label>
  );

  const passwordField = (key, label, full) => (
    <label className={full ? "bp-full" : ""}>
      {label}
      <input
        type="password"
        value={password[key]}
        onChange={(e) => setPassword({ ...password, [key]: e.target.value })}
        required
      />
    </label>
  );

  return (
    <div className="buyer-layout">
      <BuyerSidebar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <main className="buyer-main">
        <BuyerTopbar pageTitle="My Profile" menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

        <section className="buyer-content">
          <div className="bd-hero">
            <h2>My Profile</h2>
            <p>Manage your account and delivery details.</p>
          </div>

          <div className="bp-grid">
            <div className="buyer-panel bp-summary">
              <div className="bp-photo">{name[0].toUpperCase()}</div>
              <h2>{name}</h2>
              <p>Buyer</p>
              <div className="bp-info">
                <p><b>Email:</b> {profile.email || "-"}</p>
                <p><b>Phone:</b> {profile.phone || "-"}</p>
                <p><b>City:</b> {profile.city || "-"}</p>
              </div>
            </div>

            <div className="bp-column">
              <div className="buyer-panel">
                <div className="bp-title">
                  <h2>Personal &amp; Delivery Details</h2>
                  <button type="button" className="bp-edit" onClick={handleEdit}>
                    {editing ? "Save Changes" : "Edit Profile"}
                  </button>
                </div>

                <div className="bp-form">
                  {field("fullName", "Full Name")}
                  {field("email", "Email Address")}
                  {field("phone", "Phone Number", true)}
                  {field("addressLine", "Delivery Address", true)}
                  {field("city", "City")}
                  {field("state", "State")}
                  {field("pincode", "PIN Code", true)}
                </div>
                {notice && <p>{notice}</p>}
              </div>

              <form className="buyer-panel" onSubmit={handlePassword}>
                <div className="bp-title">
                  <h2>Change Password</h2>
                </div>

                <div className="bp-form">
                  {passwordField("current", "Current Password", true)}
                  {passwordField("next", "New Password")}
                  {passwordField("confirm", "Confirm New Password")}
                </div>

                {message && <p>{message}</p>}
                <button type="submit" className="buyer-primary-btn buyer-inline-btn bp-submit">
                  Update Password
                </button>
              </form>
            </div>
          </div>
        </section>

        <footer className="buyer-footer">© 2026 Kalakriti. All rights reserved.</footer>
      </main>
    </div>
  );
}

export default BuyerProfile;