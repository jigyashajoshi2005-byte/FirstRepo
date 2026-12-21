import React from 'react';
import Header from '../component/Header';
import Footer from '../component/Footer';

function News() {
    return (
        <>
            <Header />

            <div className="pg-hero">
                <h1>Kalakriti in the News</h1>
                <p>See what others are saying about us.</p>
            </div>

            <div className="pg-box">
                <div className="pg-line">
                    <div><h3>Kalakriti launches online art marketplace</h3><p>Local Daily | January 2026</p></div>
                </div>
                <div className="pg-line">
                    <div><h3>Young artists find a new home online</h3><p>Art Today | March 2026</p></div>
                </div>
                <div className="pg-line">
                    <div><h3>Startup helps artists sell across India</h3><p>Business Times | June 2026</p></div>
                </div>
            </div>

            <Footer />
        </>
    );
}

export default News;