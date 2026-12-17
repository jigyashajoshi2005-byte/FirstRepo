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

            <div className="auth-page">
                <div className="auth-card">
                    <h2>Create Account</h2>
                    <p className="auth-text">Join Kalakriti as a buyer or an artist</p>

                    <form className="contact-form" onSubmit={handleSubmit}>
                        <input type="text" name="name" placeholder="Full Name" required />
                        <input type="email" name="email" placeholder="Email" required />
                        <select name="role">
                            <option value="buyer">I want to buy art (Buyer)</option>
                            <option value="artist">I want to sell my art (Artist)</option>
                        </select>
                        <input type="password" name="password" placeholder="Password" minLength="6" required />
                        <input type="password" name="confirm" placeholder="Confirm Password" required />
                        <button type="submit">Register</button>
                    </form>

                    <p className="auth-text">
                        Already have an account? <Link to="/login">Login</Link>
                    </p>
                </div>
            </div>

            <Footer />
        </>
    );
}

export default Register;