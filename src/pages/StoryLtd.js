import React from 'react';
import Header from '../component/Header';
import Footer from '../component/Footer';

function StoryLtd() {
    return (
        <>
            <Header />

            <div className="pg-hero">
                <h1>StoryLTD</h1>
                <p>Our online auction platform for art, collectibles and more.</p>
            </div>

            <div className="pg-row">
                <div className="pg-card">
                    <h3>Absolute Tuesdays</h3>
                    <p>Weekly online auction with fresh artworks every Tuesday.</p>
                </div>
                <div className="pg-card">
                    <h3>Friday Five</h3>
                    <p>Five hand-picked artworks, one day only.</p>
                </div>
                <div className="pg-card">
                    <h3>Auction Results</h3>
                    <p>See the final prices of all past auctions.</p>
                </div>
            </div>

            <div className="pg-box">
                <h3>How to join</h3>
                <p>Register on Kalakriti, login and place your bids online from anywhere.</p>
            </div>

            <Footer />
        </>
    );
}

export default StoryLtd;