import React from 'react';
import Header from '../component/Header';
import Footer from '../component/Footer';

function Webinar() {
    return (
        <>
            <Header />

            <div className="pg-hero">
                <h1>Webinar Series</h1>
                <p>Free online talks with artists and art experts.</p>
            </div>

            <div className="pg-box">
                <div className="pg-line">
                    <div><h3>How to Start Collecting Art</h3><p>Saturday, 11:00 AM | Online</p></div>
                    <a href="/contact" className="pg-btn">Register</a>
                </div>
                <div className="pg-line">
                    <div><h3>Madhubani Art with the Artist</h3><p>Sunday, 4:00 PM | Online</p></div>
                    <a href="/contact" className="pg-btn">Register</a>
                </div>
                <div className="pg-line">
                    <div><h3>Pricing Your First Painting</h3><p>Next Saturday, 6:00 PM | Online</p></div>
                    <a href="/contact" className="pg-btn">Register</a>
                </div>
            </div>

            <Footer />
        </>
    );
}

export default Webinar;