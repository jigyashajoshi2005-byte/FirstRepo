
import React from "react";
import { Link } from "react-router-dom";
import Header from "../component/Header";
import Footer from "../component/Footer";

function ForgotPassword() {
  const handleSubmit = (e) => {
    e.preventDefault();

    // Backend email functionality will be added later.
    alert("Password reset functionality will be available after backend integration.");
  };

  return (
    <>
      <Header />

      <div className="auth-page">
        <div className="auth-card">
          <h2>Forgot Password?</h2>
          <p className="auth-text">
            Enter your registered email to reset your password.
          </p>

          <form className="contact-form" onSubmit={handleSubmit}>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              required
            />

            <button type="submit">Send Reset Link</button>
          </form>

          <p className="auth-text">
            Remember your password? <Link to="/login">Login</Link>
          </p>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default ForgotPassword;
