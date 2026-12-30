import React from 'react';
import { Link } from 'react-router-dom';
import { FiUserPlus, FiImage } from 'react-icons/fi';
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

                {/* Two-column cards */}
                <div className="sell-grid">
                    {/* Left Div: Register Now */}
                    <div className="sell-card">
                        <div className="sell-card-head">
                            <span className="sell-icon"><FiUserPlus /></span>
                            <h2>Register Now</h2>
                        </div>

                        <h3>Artist Registration: ₹999 <span className="sell-old-price">₹1,499</span></h3>
                        <p className="sell-sub">Includes taxes. There will be 25% commission applies on sold artworks.</p>

                        <ul className="sell-list">
                            <li>Quick &amp; easy registration under 5 minutes</li>
                            <li>Dedicated verified artist profile</li>
                            <li>Valid for 1 year with full benefits</li>
                        </ul>

                        <Link to="/artist-checkout" className="det-add sell-btn">
                            Register Now
                        </Link>
                    </div>

                    {/* Right Div: Upload Paintings */}
                    <div className="sell-card">
                        <div className="sell-card-head">
                            <span className="sell-icon"><FiImage /></span>
                            <h2>Upload Paintings</h2>
                        </div>

                        <h3>Showcase &amp; Sell Your Art</h3>
                        <p className="sell-sub">Already registered? Start listing your original artwork online today.</p>

                        <ul className="sell-list">
                            <li>Unlimited artwork listings</li>
                            <li>Add high-res photos, size, medium &amp; price</li>
                            <li>Reach buyers across India instantly</li>
                        </ul>

                        <Link to="/upload-painting" className="det-add sell-btn">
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