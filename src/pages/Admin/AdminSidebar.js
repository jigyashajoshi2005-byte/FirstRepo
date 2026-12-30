import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

import { MdDashboard } from "react-icons/md";
import { RiUserHeartLine } from "react-icons/ri";
import { VscTypeHierarchy } from "react-icons/vsc";
import { BsFillBagHeartFill } from "react-icons/bs";
import { ImCreditCard } from "react-icons/im";
import { FaUsers } from "react-icons/fa";
import { LuMessageSquareText } from "react-icons/lu";


export default function AdminSidebar({ menuOpen, setMenuOpen }) {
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
            {menuOpen && (
                <div
                    className="admin-overlay"
                    onClick={closeMenu}
                />
            )}

            <aside className={`admin-sidebar ${menuOpen ? "open" : ""}`}>
                {/* Main Logo */}
                <div className="admin-brand sidebar-logo">
                        <>
                            <h2>KALAKRITI</h2>
                            <span>ADMIN PANEL</span>
                        </>
                    
                </div>

                <ul className="admin-navigation sidebar-menu">
                    <li>
                        <Link
                            to="/admin"
                            className={location.pathname === "/admin" ? "admin-nav-link active" : "admin-nav-link"}
                            onClick={closeMenu}
                        >
                            <MdDashboard  className="admin-nav-icon"/>
                            <span>Dashboard</span>
                        </Link>
                    </li>

                    <li>
                        <Link
                            to="/artist-approval"
                            className={location.pathname === "/artist-approval" ? "admin-nav-link active" : "admin-nav-link"}
                            onClick={closeMenu}
                        >
                            
                            <RiUserHeartLine className="admin-nav-icon"/>
                            <span>Artist Approval</span>
                        </Link>
                    </li>

                    <li>
                        <Link
                            to="/admin/categories"
                            className={location.pathname === "/admin/categories" ? "admin-nav-link active" : "admin-nav-link"}
                            onClick={closeMenu}
                        >
                            
                            <VscTypeHierarchy className=" admin-nav-icon" />
                            <span>Categories</span>
                        </Link>
                    </li>

                    <li>
                        <Link
                            to="/admin/orders"
                            className={location.pathname === "/admin/orders" ? "admin-nav-link active" : "admin-nav-link"}
                            onClick={closeMenu}
                        >
                            <BsFillBagHeartFill className="admin-nav-icon"/>
                            <span>Orders</span>
                        </Link>
                    </li>

                    <li>
                        <Link
                            to="/admin/transactions"
                            className={location.pathname === "/admin/transactions" ? "admin-nav-link active" : "admin-nav-link"}
                            onClick={closeMenu}
                        >
                            <ImCreditCard className="admin-nav-icon"/>
                            <span>Transactions</span>
                        </Link>
                    </li>

                    <li>
                        <Link
                            to="/admin/users"
                            className={location.pathname === "/admin/users" ? "admin-nav-link active" : "admin-nav-link"}
                            onClick={closeMenu}
                        >
                            <FaUsers className="admin-nav-icon"/>
                            <span>All Users</span>
                        </Link>
                    </li>

                    <li>
                        <Link
                            to="/admin/feedback"
                            className={location.pathname === "/admin/feedback" ? "admin-nav-link active" : "admin-nav-link"}
                            onClick={closeMenu}
                        >
                            <LuMessageSquareText  className="admin-nav-icon"/>
                            <span>Feedback</span>
                        </Link>
                    </li>

                    <li>
                        <button
                            type="button"
                            className="logout-btn admin-logout"
                            onClick={handleLogout}
                        >
                            <i className="bi bi-box-arrow-right menu-icon admin-nav-icon"></i>
                            <span>Logout</span>
                        </button>
                    </li>
                </ul>
            </aside>
        </>
    );
}