import React from "react";
import { Link } from "react-router-dom";
import Header from "../component/Header";
import Footer from "../component/Footer";

function AboutUs() {
    return (
        <>
            <Header />

            <div className="about">
                <div className="hero">
                    <p className="tag">WELCOME TO KALAKRITI</p>
                    <h1>Connecting Artists With Art Lovers</h1>
                    <p>
                        Kalakriti is an online art marketplace where independent artists sell original
                        artwork directly to buyers, without expensive galleries or middlemen.
                    </p>

                    <div className="stats">
                        <div><h2>3</h2><p>User Roles</p></div>
                        <div><h2>24/7</h2><p>Open Access</p></div>
                        <div><h2>100%</h2><p>Original Art</p></div>
                    </div>
                </div>

                <div className="box">
                    <h2>Featured Collections</h2>

                    <div className="row">
                        <div className="card">
                            <img src={require("../assets/about_1.jpg")} alt="Abstracts" className="cover" />
                            <h3>Abstracts</h3>
                        </div>
                        <div className="card">
                            <img src={require("../assets/about_2.jpg")} alt="Portraits" className="cover" />
                            <h3>Portraits</h3>
                        </div>
                        <div className="card">
                            <img src={require("../assets/about_3.avif")} alt="Landscapes" className="cover" />
                            <h3>Landscapes</h3>
                        </div>
                        <div className="card">
                            <img src={require("../assets/about_4.jpg")} alt="Allegorical" className="cover"/>
                            <h3>Allegorical</h3>
                        </div>
                        <div className="card">
                            <img src={require("../assets/about_5.webp")} alt="Pop Art" className="cover" />
                            <h3>Pop Art</h3>
                        </div>
                    </div>

                    <div className="row">
                        <div className="card">
                            <img src={require("../assets/about_6.avif")} alt="Hyperrealism" className="cover" />
                            <h3>Hyperrealism</h3>
                        </div>
                        <div className="card">
                            <img src={require("../assets/about_7.jpg")} alt="Baroque" className="cover" />
                            <h3>Baroque</h3>
                        </div>
                        <div className="card">
                            <img src={require("../assets/about_8.webp")} alt="Pointillism" className="cover" />
                            <h3>Pointillism</h3>
                        </div>
                        <div className="card">
                            <img src={require("../assets/about_9.webp")} alt="Cubism" className="cover" />
                            <h3>Cubism</h3>
                        </div>
                        <div className="card">
                            <img src={require("../assets/about_10.jpg")} alt="Painterly" className="cover" />
                            <h3>Painterly</h3>
                        </div>
                    </div>
                </div>

                <div className="box">
                    <h2>Who Uses Kalakriti?</h2>
                    <div className="row">
                        <div className="info cover">
                            <h3>Buyer</h3>
                            <p>Search and filter artworks, save favourites, pay online and track orders.</p>
                        </div>
                        <div className="info cover">
                            <h3>Artist</h3>
                            <p>Upload paintings, manage inventory and track sales and earnings.</p>
                        </div>
                        <div className="info cover">
                            <h3>Admin</h3>
                            <p>Approves artists, manages categories and keeps the platform safe.</p>
                        </div>
                    </div>
                </div>

                <div className="box">
                    <h2>Why Kalakriti?</h2>
                    <div className="row">
                        <div className="info cover">
                            <h3>Buy Art You Love</h3>
                            <p>Original art for every budget and style.</p>
                        </div>
                        <div className="info cover">
                            <h3>Verified Artists</h3>
                            <p>Every artist is approved by our admin.</p>
                        </div>
                        <div className="info cover">
                            <h3>Support Artists</h3>
                            <p>No gallery commission, so artists earn more.</p>
                        </div>
                        <div className="info cover">
                            <h3>Secure Payments</h3>
                            <p>Funds are held safely until delivery.</p>
                        </div>
                    </div>
                </div>

                <div className="box">
                    <h2>Our Studio & Community</h2>
                    <div className="row">
                        <div className="card">
                            <img src={require("../assets/contact_img.jpg")} alt="Kalakriti Gallery Space" />
                            <h3>Curated With Care</h3>
                            <p>Every piece is shared with clear details so buyers can choose with confidence.</p>
                        </div>
                        <div className="card">
                            <img src={require("../assets/exhib_1.jpg")} alt="Art Exhibitions" />
                            <h3>Art Exhibitions</h3>
                            <p>Celebrating regional talent, traditional crafts, and modern expressions.</p>
                        </div>
                    </div>
                    <div className="h-buttons">
                        <Link to="/paintings" className="hero-btn btn">Explore Paintings</Link>
                        <Link to="/artist" className="hero-btn btn">Meet Artists</Link>
                    </div>
                </div>
            </div>

            <Footer />
        </>
    );
}

export default AboutUs;