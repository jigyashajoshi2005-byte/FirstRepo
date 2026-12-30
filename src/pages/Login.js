
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../component/Header';
import Footer from '../component/Footer';
import galleryImage from '../assets/kalakriti-login-gallery.png';

function Login() {
    const navigate = useNavigate();
    const [role, setRole] = useState("buyer");
    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();

        sessionStorage.setItem("kalakritiRole", role);

        const pages = {
            buyer: "/buyer-dashboard",
            artist: "/artist-dashboard",
            admin: "/admin"
        };

        navigate(pages[role]);
    };

    return (
        <>
            <Header />

            <div className="login-page">

                {/* LEFT IMAGE SECTION */}
                <div className="login-left">
                    <img
                        src={galleryImage}
                        alt="Kalakriti Art Gallery"
                    />
                </div>

                {/* RIGHT LOGIN SECTION */}
                <div className="login-right">
                    <div className="login-card">

                        <div className="login-title">
                            <span>YOUR ART JOURNEY CONTINUES</span>
                            <h2>Welcome Back!</h2>
                            <p>Login to your Kalakriti account.</p>
                        </div>

                        <form onSubmit={handleSubmit}>

                            <label>Email Address</label>
                            <input
                                type="email"
                                name="email"
                                placeholder="Enter your email address"
                                required
                            />

                            <label>Password</label>

                            <div className="password-field">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    placeholder="Enter your password"
                                    required
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? "Hide" : "Show"}
                                </button>
                            </div>

                            <label className="role-label">Login As</label>

                            <div className="role-selection">
                                <button
                                    type="button"
                                    className={role === "buyer" ? "active" : ""}
                                    onClick={() => setRole("buyer")}
                                >
                                    Buyer
                                </button>

                                <button
                                    type="button"
                                    className={role === "artist" ? "active" : ""}
                                    onClick={() => setRole("artist")}
                                >
                                    Artist
                                </button>

                                <button
                                    type="button"
                                    className={role === "admin" ? "active" : ""}
                                    onClick={() => setRole("admin")}
                                >
                                    Admin
                                </button>
                            </div>

                            <div className="login-options">
                                <label>
                                    <input type="checkbox" />
                                    Remember me
                                </label>

                                <Link to="/forgot-password">
                                    Forgot password?
                                </Link>
                            </div>

                            <button type="submit" className="login-btn">
                                Login to Account
                            </button>

                        </form>

                        {/* ONLY REGISTER LINK */}
                        <div className="login-register">
                            Don't have an account?
                            <Link to="/register"> Register here</Link>
                        </div>

                    </div>
                </div>

            </div>

            <Footer />
        </>
    );
}

export default Login;
