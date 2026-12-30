import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { MdDashboard } from "react-icons/md";
import { BsGridFill, BsHeartFill, BsCart3, BsBagCheckFill } from "react-icons/bs";
import { FaUser } from "react-icons/fa";
import { FiLogOut } from "react-icons/fi";

export default function BuyerSidebar({ menuOpen, setMenuOpen }) {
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
      {menuOpen && <div className="buyer-overlay" onClick={closeMenu} />}

      <aside className={`buyer-sidebar ${menuOpen ? "open" : ""}`}>
        <div className="buyer-brand sidebar-logo">
          <h2>KALAKRITI</h2>
          <span>BUYER SPACE</span>
        </div>

        <ul className="buyer-navigation sidebar-menu">
          <li>
            <Link
              to="/buyer-dashboard"
              className={
                location.pathname === "/buyer-dashboard"
                  ? "buyer-nav-link active"
                  : "buyer-nav-link"
              }
              onClick={closeMenu}
            >
              <MdDashboard className="buyer-nav-icon" />
              <span>Dashboard</span>
            </Link>
          </li>

          <li>
            <Link
              to="/paintings"
              className={
                location.pathname === "/paintings"
                  ? "buyer-nav-link active"
                  : "buyer-nav-link"
              }
              onClick={closeMenu}
            >
              <BsGridFill className="buyer-nav-icon" />
              <span>Browse Artworks</span>
            </Link>
          </li>

          <li>
            <Link
              to="/myfav"
              className={
                location.pathname === "/myfav"
                  ? "buyer-nav-link active"
                  : "buyer-nav-link"
              }
              onClick={closeMenu}
            >
              <BsHeartFill className="buyer-nav-icon" />
              <span>My Wishlist</span>
            </Link>
          </li>

          <li>
            <Link
              to="/mycart"
              className={
                location.pathname === "/mycart"
                  ? "buyer-nav-link active"
                  : "buyer-nav-link"
              }
              onClick={closeMenu}
            >
              <BsCart3 className="buyer-nav-icon" />
              <span>My Cart</span>
            </Link>
          </li>

          <li>
            <Link
              to="/myorders"
              className={
                location.pathname === "/myorders"
                  ? "buyer-nav-link active"
                  : "buyer-nav-link"
              }
              onClick={closeMenu}
            >
              <BsBagCheckFill className="buyer-nav-icon" />
              <span>My Orders</span>
            </Link>
          </li>

          <li>
            <Link
              to="/buyer/profile"
              className={
                location.pathname === "/buyer/profile"
                  ? "buyer-nav-link active"
                  : "buyer-nav-link"
              }
              onClick={closeMenu}
            >
              <FaUser className="buyer-nav-icon" />
              <span>My Profile</span>
            </Link>
          </li>

          <li className="buyer-logout-item">
            <button
              type="button"
              className="logout-btn buyer-logout"
              onClick={handleLogout}
            >
              <FiLogOut className="buyer-nav-icon" />
              <span>Logout</span>
            </button>
          </li>
        </ul>
      </aside>
    </>
  );
}