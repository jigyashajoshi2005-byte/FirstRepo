import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../component/Header';
import Footer from '../component/Footer';

function TermsConditions() {
    return (
        <>
            <Header />

            <div className="pg-hero">
                <h1>Terms & Conditions</h1>
                <p>Rules and responsibilities for using the Kalakriti platform.</p>
            </div>

            <div className="pg-box">
                <h3>Using the Website</h3>
                <p>By browsing or placing an order on Kalakriti, you agree to provide accurate details and use the platform respectfully.</p>

                <h3>Artwork Pricing & Availability</h3>
                <p>All prices are listed in Indian Rupees (₹). Because most paintings are original works, availability may change once a piece is sold.</p>

                <h3>Artist Responsibilities</h3>
                <p>Artists listing on Kalakriti must upload only original work they own the rights to sell, with honest descriptions and photos.</p>

                <h3>Changes to Terms</h3>
                <p>Kalakriti may update these terms as the platform grows. Continued use of the site means you accept the updated terms.</p>

                <div style={{ marginTop: '24px' }}>
                    <Link to="/paintings" className="pg-btn">Browse Paintings</Link>
                </div>
            </div>

            <Footer />
        </>
    );
}

export default TermsConditions;