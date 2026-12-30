import React, { useState } from "react";
import ArtistSidebar from "./ArtistSidebar";
import ArtistTopbar from "./ArtistTopbar";


const read = (key, fallback) => JSON.parse(localStorage.getItem(key)) || fallback;
const emptyPassword = { current: "", next: "", confirm: "" };

function ArtistMyProfile() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [profile, setProfile] = useState(() => read("currentUser", {}));
  const [password, setPassword] = useState(emptyPassword);
  const [show, setShow] = useState(false);
  const [message, setMessage] = useState("");

  const name = profile.name || profile.fullName || "Artist";
  const status = ["active", "approved"].includes(profile.status?.toLowerCase())
    ? "Active"
    : "Pending";

  const handleChange = (e) =>
    setProfile({ ...profile, [e.target.name]: e.target.value });

  const updateUser = (changes) => {
    const users = read("users", []).map((u) =>
      u.email === profile.email ? { ...u, ...changes } : u
    );
    localStorage.setItem("users", JSON.stringify(users));
  };

  const handleSave = () => {
    if (editing && profile.email) {
      const { password: oldPassword, ...details } = profile;
      localStorage.setItem("currentUser", JSON.stringify(profile));
      updateUser(details);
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
      setMessage("New password is not strong enough.");
    } else if (password.next !== password.confirm) {
      setMessage("New passwords do not match.");
    } else {
      updateUser({ password: password.next });
      const updated = { ...profile, password: password.next };
      setProfile(updated);
      localStorage.setItem("currentUser", JSON.stringify(updated));
      setPassword(emptyPassword);
      setMessage("Password updated.");
    }
  };

  // a plain function, so inputs keep focus while typing
  const field = (key, label, full) => (
    <label className={full ? "ap-full" : ""}>
      {label}
      <input
        name={key}
        value={profile[key] || ""}
        onChange={handleChange}
        readOnly={!editing || key === "email"}
      />
    </label>
  );

  const passwordField = (key, label, full) => (
    <label className={full ? "ap-full" : ""}>
      {label}
      <input
        type={show ? "text" : "password"}
        value={password[key]}
        onChange={(e) => {
          setPassword({ ...password, [key]: e.target.value });
          setMessage("");
        }}
        required
      />
    </label>
  );

  return (
    <div className="ad-layout">
      <ArtistSidebar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <div className="ad-main">
        <ArtistTopbar title="My Profile" menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

        <main className="ad-content">
          <div className="ad-hero">
            <h1>My Profile</h1>
            <p>Manage your artist information.</p>
          </div>

          <div className="ap-grid">
            <div className="ad-card ap-summary">
              <div className="ap-photo">{name[0].toUpperCase()}</div>
              <h2>{name}</h2>
              <p>Artist</p>
              <span className={`ap-status ${status.toLowerCase()}`}>{status}</span>
              <div className="ap-info">
                <p><b>Email:</b> {profile.email || "-"}</p>
                <p><b>Art Type:</b> {profile.artType || "-"}</p>
                <p><b>City:</b> {profile.city || "-"}</p>
              </div>
            </div>

            <div className="ap-column">
              <div className="ad-card">
                <div className="ap-title">
                  <h2>Contact &amp; Personal Details</h2>
                  <button type="button" className="ad-btn" onClick={handleSave}>
                    {editing ? "Save Changes" : "Edit Profile"}
                  </button>
                </div>

                <div className="ap-form">
                  {field("name", "Full Name")}
                  {field("email", "Email Address")}
                  {field("phone", "Phone Number")}
                  {field("artType", "Art Type")}
                  {field("city", "City")}
                  {field("state", "State")}
                  {field("address", "Address", true)}
                  {field("bio", "Short Bio", true)}
                </div>
              </div>

              <form className="ad-card" onSubmit={handlePassword}>
                <div className="ap-title">
                  <h2>Change Password</h2>
                </div>
                <p>Use at least 8 characters with A, a, a number and a symbol.</p>

                <div className="ap-form">
                  {passwordField("current", "Current Password", true)}
                  {passwordField("next", "New Password")}
                  {passwordField("confirm", "Confirm New Password")}
                </div>

                <label className="ap-show">
                  <input type="checkbox" checked={show} onChange={() => setShow(!show)} />
                  Show passwords
                </label>
                {message && <p>{message}</p>}
                <button type="submit" className="ad-btn">Update Password</button>
              </form>
            </div>
          </div>
        </main>

        <footer className="ad-footer">© 2026 Kalakriti. All rights reserved.</footer>
      </div>
    </div>
  );
}

export default ArtistMyProfile;