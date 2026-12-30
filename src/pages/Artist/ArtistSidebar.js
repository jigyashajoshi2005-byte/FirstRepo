import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

import { MdDashboard } from "react-icons/md";
import { BsImages, BsUpload, BsFillBagHeartFill } from "react-icons/bs";
import { ImCreditCard } from "react-icons/im";
import { FaUser } from "react-icons/fa";
import { FiLogOut } from "react-icons/fi";

// used by ArtistDashboard.js to know which page is open
export const menuItems = [
  { name: "Dashboard", path: "/artist-dashboard" },
  { name: "My Artworks", path: "/artist-dashboard/artworks" },
  { name: "Upload Artwork", path: "/upload-painting" },
  { name: "Orders", path: "/artist-dashboard/orders" },
  { name: "Sales & Earnings", path: "/artist-dashboard/sales" },
  { name: "My Profile", path: "/artist-dashboard/profile" },
];

export default function ArtistSidebar({ menuOpen, setMenuOpen }) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    sessionStorage.removeItem("kalakritiRole");
    localStorage.removeItem("auth");
    navigate("/login", { replace: true });
  };

  const closeMenu = () => {
    if (setMenuOpen) setMenuOpen(false);
  };

  return (
    <>
      {menuOpen && <div className="ad-overlay" onClick={closeMenu} />}

      <aside className={`ad-sidebar ${menuOpen ? "open" : ""}`}>
        <div className="ad-brand">
          <h2>KALAKRITI</h2>
          <span>ARTIST STUDIO</span>
        </div>

        <ul className="ad-nav">
          <li>
            <Link
              to="/artist-dashboard"
              className={location.pathname === "/artist-dashboard" ? "ad-link active" : "ad-link"}
              onClick={closeMenu}
            >
              <MdDashboard className="ad-icon" />
              <span>Dashboard</span>
            </Link>
          </li>

          <li>
            <Link
              to="/myartworks"
              className={location.pathname === "/myartworks" ? "ad-link active" : "ad-link"}
              onClick={closeMenu}
            >
              <BsImages className="ad-icon" />
              <span>My Artworks</span>
            </Link>
          </li>

          <li>
            <Link
              to="/upload-painting"
              className={location.pathname === "/upload-painting" ? "ad-link active" : "ad-link"}
              onClick={closeMenu}
            >
              <BsUpload className="ad-icon" />
              <span>Upload Artwork</span>
            </Link>
          </li>

          <li>
            <Link
              to="/artistorders"
              className={location.pathname === "/artistorders" ? "ad-link active" : "ad-link"}
              onClick={closeMenu}
            >
              <BsFillBagHeartFill className="ad-icon" />
              <span>Orders</span>
            </Link>
          </li>

          <li>
            <Link
              to="/artistsales"
              className={location.pathname === "/artistsales" ? "ad-link active" : "ad-link"}
              onClick={closeMenu}
            >
              <ImCreditCard className="ad-icon" />
              <span>Sales &amp; Earnings</span>
            </Link>
          </li>

          <li>
            <Link
              to="/artistprofile"
              className={location.pathname === "/artistprofile" ? "ad-link active" : "ad-link"}
              onClick={closeMenu}
            >
              <FaUser className="ad-icon" />
              <span>My Profile</span>
            </Link>
          </li>

          <li>
            <button type="button" className="ad-link" onClick={handleLogout}>
              <FiLogOut className="ad-icon" />
              <span>Logout</span>
            </button>
          </li>
        </ul>
      </aside>
    </>
  );
}