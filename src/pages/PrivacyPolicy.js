import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../component/Header';
import Footer from '../component/Footer';

function PrivacyPolicy() {
    return (
        <>
            <Header />

            <div className="pg-hero">
                <h1>Privacy Policy</h1>
                <p>How Kalakriti collects, uses, and protects your information.</p>
            </div>

            <div className="pg-box">
                <h3>Information We Collect</h3>
                <p>When you create an account, place an order, or subscribe to our newsletter, we may collect your name, email address, and delivery details.</p>

                <h3>How We Use Your Information</h3>
                <p>Your information is used to process orders, connect buyers with artists, respond to messages, and share updates you subscribe to.</p>

                <h3>Browser Storage</h3>
                <p>Items saved in My Cart and My Favourites are stored locally in your browser so your selections stay available when you return.</p>

                <h3>Data Protection</h3>
                <p>We do not sell your personal information to third parties. If you have privacy questions, please reach out through our Contact Us page.</p>

                <div style={{ marginTop: '24px' }}>
                    <Link to="/contact" className="pg-btn">Contact Us</Link>
                </div>
            </div>

            <Footer />
        </>
    );
}

export default PrivacyPolicy;