import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../component/Header';
import Footer from '../component/Footer';

function HowToBuy() {
    return (
        <>
            <Header />

            <div className="pg-hero">
                <h1>How to Buy</h1>
                <p>Simple steps to discover and collect original artworks on Kalakriti.</p>
            </div>

            <div className="pg-box">
                <h3>1. Explore & Filter</h3>
                <p>Browse paintings by category (Abstract, Portrait, Landscape, Pop Art, Cubism, Madhubani) or filter by budget in Rupees.</p>

                <h3>2. Save Favourites & Add to Cart</h3>
                <p>Open any painting to read its details, save pieces to My Favourites, or add them to My Cart when you are ready.</p>

                <h3>3. Complete Payment</h3>
                <p>Proceed from My Cart to checkout and complete your order securely.</p>

                <h3>4. Receive Your Artwork</h3>
                <p>Get your artwork carefully packed and delivered to your home.</p>

                <div style={{ marginTop: '24px' }}>
                    <Link to="/paintings" className="pg-btn">Browse Paintings</Link>
                </div>
            </div>

            <Footer />
        </>
    );
}

export default HowToBuy;