import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../component/Header';
import Footer from '../component/Footer';

function Disclaimer() {
    return (
        <>
            <Header />

            <div className="pg-hero">
                <h1>Disclaimer</h1>
                <p>Important notes regarding artwork displays and website content.</p>
            </div>

            <div className="pg-box">
                <h3>Color & Screen Differences</h3>
                <p>We aim to display artwork photos as accurately as possible, though actual colors may vary slightly depending on your screen and lighting.</p>

                <h3>Handmade Variations</h3>
                <p>Because paintings are created by hand, minor variations in texture, brushstrokes, or dimensions are natural parts of original art.</p>

                <h3>Demo Project Notice</h3>
                <p>Some features such as cart storage, newsletter signup, and checkout flows may operate as browser-based demonstrations during development.</p>

                <div style={{ marginTop: '24px' }}>
                    <Link to="/" className="pg-btn">Back to Home</Link>
                </div>
            </div>

            <Footer />
        </>
    );
}

export default Disclaimer;