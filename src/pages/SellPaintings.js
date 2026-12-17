import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../component/Header';
import Footer from '../component/Footer';

const steps = [
    { num: 1, title: "Register & Pay Fee", text: "Create your artist account and pay the ₹999 annual registration fee." },
    { num: 2, title: "Upload Artworks", text: "Add paintings with your own price and clear photos." },
    { num: 3, title: "Pack & Ship Order", text: "Pack safely with a signed certificate once a buyer orders." },
    { num: 4, title: "Get Paid", text: "Receive payment within 10–15 days after delivery confirmation." },
];

const tips = [
    "Popular price range: ₹5,000 to ₹15,000",
    "Popular sizes: around 18x24 and 24x36 inches",
    "Clear photos with no clutter in the background sell better",
    "Upload 6+ original artworks to become a verified artist",
];

function SellPaintings() {
    return (
        <>
            <Header />

            <div className="art-wrap">
                <div className="art-head">
                    <h1>Sell Your Paintings Online</h1>
                    <p>Set your own price, showcase original art, and reach buyers across India.</p>
                </div>

                <div className="sell-offer">
                    {/* <p className="h-date">Limited Time Offer · Valid for 1 Year</p> */}
                    <h2>Artist Registration: ₹999 <span className="sell-old-price">₹1,499</span></h2>
                    <p>Includes taxes. 25% commission applies on sold artworks.</p>

                    <div className="sell-actions">
                        <Link to="/artist-checkout" className="det-add">
                            Register Now
                        </Link>
                        <Link to="/upload-painting" className="det-add">
                            Upload a Painting
                        </Link>
                    </div>
                </div>

                <section className="h-section">
                    <div className="h-head center">
                        <h2>How It Works</h2>
                        <p>Simple steps from registration to payout</p>
                    </div>

                    <div className="h-steps">
                        {steps.map((s) => (
                            <div className="h-step" key={s.num}>
                                <span className="h-step-no">{s.num}</span>
                                <h3>{s.title}</h3>
                                <p>{s.text}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="h-section">
                    <div className="h-head center">
                        <h2>What Sells Fast</h2>
                        <p>Quick tips for new artists</p>
                    </div>

                    <div className="h-grid-2">
                        {tips.map((tip) => (
                            <div className="h-review" key={tip}>
                                <p>{tip}</p>
                            </div>
                        ))}
                    </div>
                </section>
            </div>

            <Footer />
        </>
    );
}

export default SellPaintings;