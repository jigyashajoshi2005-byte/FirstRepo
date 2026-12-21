import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../component/Header';
import Footer from '../component/Footer';

function ArtGuide() {
    return (
        <>
            <Header />

            <div className="pg-hero">
                <h1>Art Guide</h1>
                <p>Helpful tips on choosing styles, wall placement, and caring for paintings.</p>
            </div>

            <div className="pg-row">
                <div className="pg-card">
                    <h3>Choosing a Style</h3>
                    <p>Pick Abstract or Pop Art for lively modern spaces, Landscape for calm rooms, or Madhubani for rich traditional detailing.</p>
                </div>

                <div className="pg-card">
                    <h3>Sizing & Wall Space</h3>
                    <p>Measure your wall first so the artwork feels balanced—not too small above a sofa or crowded in a narrow spot.</p>
                </div>

                <div className="pg-card">
                    <h3>Art Care</h3>
                    <p>Keep paintings away from direct harsh sunlight, damp walls, and heavy moisture, and dust gently with a soft dry cloth.</p>
                </div>
            </div>

            <div className="pg-box">
                <Link to="/paintings" className="pg-btn">Explore Collection</Link>
            </div>

            <Footer />
        </>
    );
}

export default ArtGuide;