
import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../component/Header';
import Footer from '../component/Footer';

function Register() {

    const handleSubmit = (e) => {
        e.preventDefault();

        const form = e.target;

        if (form.password.value !== form.confirm.value) {
            alert("Passwords do not match!");
            return;
        }

        alert("Account created! Artist accounts need admin approval.");
        form.reset();
    };

    return (
        <>
            <Header />

            <div className="register-page">

                {/* Left Section */}
                <div className="register-left">

                    <p className="register-brand">JOIN KALAKRITI</p>

                    <div className="register-content">
                        <span>CREATE SOMETHING BEAUTIFUL</span>

                        <h1>
                            Be a part of our
                            <em> art </em>
                            community.
                        </h1>

                        <p>
                            Discover, Buy and Sell Unique Artworks
                            from Talented Artists.
                        </p>
                    </div>

                    <div className="register-features">
                        <div>
                            <strong>01</strong>
                            <p>Explore Art</p>
                        </div>

                        <div>
                            <strong>02</strong>
                            <p>Connect with Artists</p>
                        </div>

                        <div>
                            <strong>03</strong>
                            <p>Secure & Safe</p>
                        </div>
                    </div>

                    <p className="register-bottom">
                        WHERE CREATIVITY MEETS PASSION
                    </p>

                </div>

                {/* Right Section */}
                <div className="register-right">

                    <div className="register-card">

                        <div className="register-heading">
                            <span>GET STARTED</span>
                            <h2>Create Account</h2>
                            <p>Join Kalakriti as a buyer or an artist.</p>
                        </div>

                        <form onSubmit={handleSubmit}>

                            <input
                                type="text"
                                name="name"
                                placeholder="Full Name"
                                required
                            />

                            <input
                                type="email"
                                name="email"
                                placeholder="Email Address"
                                required
                            />

                            <select name="role" defaultValue="buyer" required>
                                <option value="buyer">
                                    I want to buy art (Buyer)
                                </option>

                                <option value="artist">
                                    I want to sell my art (Artist)
                                </option>
                            </select>

                            <input
                                type="password"
                                name="password"
                                placeholder="Password"
                                minLength="6"
                                required
                            />

                            <input
                                type="password"
                                name="confirm"
                                placeholder="Confirm Password"
                                required
                            />

                            <button type="submit">
                                Create Account
                            </button>

                        </form>

                        <div className="register-login">
                            Already have an account?
                            <Link to="/login"> Login</Link>
                        </div>

                    </div>

                </div>

            </div>

            <Footer />
        </>
    );
}

export default Register;
