import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../component/Header';
import Footer from '../component/Footer';

function HowToSell() {
    return (
        <>
            <Header />

            <div className="pg-hero">
                <h1>How to Sell</h1>
                <p>Share your original artworks with art lovers and collectors.</p>
            </div>

            <div className="pg-box">
                <h3>1. Create Your Account</h3>
                <p>Register on Kalakriti to set up your presence as an artist on the platform.</p>

                <h3>2. Prepare Your Artwork Details</h3>
                <p>Keep clear photos, artwork title, style category, medium, size, and fair price ready before listing.</p>

                <h3>3. Upload & List</h3>
                <p>Use the Upload Painting / Sell Paintings flow to publish your work and connect with buyers.</p>

                <div style={{ marginTop: '24px', display: 'flex', gap: '12px' }}>
                    <Link to="/sell-paintings" className="pg-btn">Sell Paintings</Link>
                    <Link to="/register" className="pg-btn">Register</Link>
                </div>
            </div>

            <Footer />
        </>
    );
}

export default HowToSell;