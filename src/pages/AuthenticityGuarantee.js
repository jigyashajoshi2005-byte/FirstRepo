import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../component/Header';
import Footer from '../component/Footer';

function AuthenticityGuarantee() {
    return (
        <>
            <Header />

            <div className="pg-hero">
                <h1>Authenticity Guarantee</h1>
                <p>Our commitment to original, artist-created artwork.</p>
            </div>

            <div className="pg-box">
                <h3>Original Works Only</h3>
                <p>Every painting sold on Kalakriti is listed directly by independent artists and presented as an original or clearly marked edition.</p>

                <h3>Verified Artists</h3>
                <p>Artist accounts and submitted artworks are reviewed before going live to help protect collectors from unauthorized copies.</p>

                <h3>Certificate of Authenticity</h3>
                <p>Original paintings are accompanied by artist details and a signed certificate of authenticity upon delivery.</p>

                <h3>Report a Concern</h3>
                <p>If you ever have a question about the authenticity of an artwork listed on our platform, please contact our team.</p>

                <div style={{ marginTop: '24px' }}>
                    <Link to="/contact" className="pg-btn">Contact Us</Link>
                </div>
            </div>

            <Footer />
        </>
    );
}

export default AuthenticityGuarantee;