import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../component/Header';
import Footer from '../component/Footer';

function Login() {
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();

        // Later your backend will send the real role: "buyer", "artist" or "admin"
        const role = "buyer";

        // Where each user goes after login (change when you build the dashboards)
        const pages = {
            buyer: "/",
            artist: "/",
            admin: "/",
        };

        navigate(pages[role]);
    };

    return (
        <>
            <Header />

            <div className="auth-page">
                <div className="auth-card">
                    <h2>Welcome Back</h2>
                    <p className="auth-text">Login to your Kalakriti account</p>

                    <form className="contact-form" onSubmit={handleSubmit}>
                        <input type="email" name="email" placeholder="Email" required />
                        <input type="password" name="password" placeholder="Password" required />
                        <button type="submit">Login</button>
                    </form>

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