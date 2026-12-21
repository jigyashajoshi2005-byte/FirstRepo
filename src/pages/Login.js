import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../component/Header';
import Footer from '../component/Footer';

function Login() {
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();

        const role = e.target.role.value;

        // Save selected role for the frontend demo
        sessionStorage.setItem("kalakritiRole", role);

        // Redirect according to selected role
        const pages = {
            buyer: "/buyer-dashboard",
            artist: "/artist-dashboard",
            admin: "/admin",
        };

        navigate(pages[role]);
    };

    return (
        <>
            <Header />

            <div className="auth-page">
                <div className="auth-card">
                    <h2>Welcome Back</h2>
                    <p className="auth-text">
                        Login to your Kalakriti account
                    </p>

                    <form className="contact-form" onSubmit={handleSubmit}>

                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            required
                        />

                        <input
                            type="password"
                            name="password"
                            placeholder="Password"
                            required
                        />

                        <select name="role" required defaultValue="buyer">
                            <option value="buyer">Login as Buyer</option>
                            <option value="artist">Login as Artist</option>
                            <option value="admin">Login as Admin</option>
                        </select>

                        <button type="submit">Login</button>
                    </form>

                    <p className="auth-text">
                        <Link to="/forgot-password">
                            Forgot Password?
                        </Link>
                    </p>

                    <p className="auth-text">
                        New here? <Link to="/register">Create an account</Link>
                    </p>
                </div>
            </div>

            <Footer />
        </>
    );
}

export default Login;
