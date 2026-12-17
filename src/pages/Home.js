import React from 'react';
import { Link } from 'react-router-dom';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Header from '../component/Header';
import Footer from '../component/Footer';

function Home() {
    const settings = {
        dots: true,
        infinite: true,
        slidesToShow: 1,
        speed: 800,
        autoplay: true,
        autoplaySpeed: 3000,
        fade: true,
        arrows: false,
    };

    return (
        <>
            <Header />

            {/* Slider */}
            <div className="slider-container">
                <Slider {...settings}>
                    <div><img src={require('../assets/slide_img_1.jpg')} alt="Art slide" className="bg-img" /></div>
                    <div><img src={require('../assets/slide_img_2.jpg')} alt="Art slide" className="bg-img" /></div>
                    <div><img src={require('../assets/slide_img_3.jpg')} alt="Art slide" className="bg-img" /></div>
                    <div><img src={require('../assets/slide_img_4.webp')} alt="Art slide" className="bg-img" /></div>
                    <div><img src={require('../assets/slide_img_5.jpg')} alt="Art slide" className="bg-img" /></div>
                    <div><img src={require('../assets/slide_img_6.jpg')} alt="Art slide" className="bg-img" /></div>
                    <div><img src={require('../assets/slide_img_7.jpg')} alt="Art slide" className="bg-img" /></div>
                    <div><img src={require('../assets/slide_img_8.jpg')} alt="Art slide" className="bg-img" /></div>
                </Slider>

                <div className="hero-text">
                    <p className="hero-tag">KALAKRITI · ONLINE ART MARKETPLACE</p>
                    <h1>Buy Original Art Directly From Artists</h1>
                    <a href="#gallery" className="hero-btn">Explore Gallery</a>
                </div>
            </div>

            {/* Shop by category */}
            <section className="h-section" id="gallery">
                <div className="h-head center">
                    <h2>Shop by Category</h2>
                    <p>Find art that matches your style</p>
                </div>

                <div className="h-cats">
                    <Link to="/paintings?category=Abstract" className="h-cat">
                        <img src={require('../assets/about_1.jpg')} alt="Abstract" className="cover" />
                        <span>Abstract</span>
                    </Link>
                    <Link to="/paintings?category=Portrait" className="h-cat">
                        <img src={require('../assets/about_2.jpg')} alt="Portrait" className="cover" />
                        <span>Portrait</span>
                    </Link>
                    <Link to="/paintings?category=Landscape" className="h-cat">
                        <img src={require('../assets/about_3.avif')} alt="Landscape" className="cover" />
                        <span>Landscape</span>
                    </Link>
                    <Link to="/paintings?category=Pop Art" className="h-cat">
                        <img src={require('../assets/about_5.webp')} alt="Pop Art" className="cover" />
                        <span>Pop Art</span>
                    </Link>
                    <Link to="/paintings?category=Cubism" className="h-cat">
                        <img src={require('../assets/about_9.webp')} alt="Cubism" className="cover" />
                        <span>Cubism</span>
                    </Link>
                    <Link to="/paintings?category=Madhubani" className="h-cat">
                        <img src={require('../assets/madhu_1.avif')} alt="Madhubani" className="cover" />
                        <span>Madhubani</span>
                    </Link>
                </div>
            </section>

            {/* Best Sellers */}
            <section className="h-section">
                <div className="h-head">
                    <h2>Best Sellers</h2>
                    <Link to="/paintings" className="h-viewall">View All →</Link>
                </div>

                <div className="h-grid-4">
                    <Link to="/paintings?category=Landscape" className="h-card">
                        <img src={require('../assets/seller_1.avif')} alt="Whispering Tree" className="cover" />
                        <h3>Whispering Tree</h3>
                        <p className="h-price">from ₹18000</p>
                    </Link>
                    <Link to="/paintings?category=Madhubani" className="h-card">
                        <img src={require('../assets/seller_2.png')} alt="Mriga Van Shobha" className="cover" />
                        <h3>Mriga Van Shobha</h3>
                        <p className="h-price">from ₹3899</p>
                    </Link>
                    <Link to="/paintings?category=Abstract" className="h-card">
                        <img src={require('../assets/seller_3.avif')} alt="Chromatic Peaks of Life" className="cover" />
                        <h3>Chromatic Peaks of Life</h3>
                        <p className="h-price">from ₹2999</p>
                    </Link>
                    <Link to="/paintings?category=Pop Art" className="h-card">
                        <img src={require('../assets/seller_4.avif')} alt="Pop Burst" className="cover" />
                        <h3>Pop Burst</h3>
                        <p className="h-price">from ₹2999</p>
                    </Link>
                </div>
            </section>

            {/* Madhubani Paintings */}
            <section className="h-section">
                <div className="h-head">
                    <h2>Madhubani Paintings</h2>
                    <Link to="/paintings?category=Madhubani" className="h-viewall">View All →</Link>
                </div>

                <div className="h-grid-4">
                    <Link to="/paintings?category=Madhubani" className="h-card">
                        <img src={require('../assets/madhu_1.avif')} alt="Gond Forest Chronicles" className="cover" />
                        <h3>Gond Forest Chronicles</h3>
                        <p className="h-price">from ₹2999</p>
                    </Link>
                    <Link to="/paintings?category=Madhubani" className="h-card">
                        <img src={require('../assets/madhu_2.png')} alt="Pakshi Lok Rang" className="cover" />
                        <h3>Pakshi Lok Rang</h3>
                        <p className="h-price">from ₹3899</p>
                    </Link>
                    <Link to="/paintings?category=Madhubani" className="h-card">
                        <img src={require('../assets/madhu_3.jpg')} alt="Floral Grace of Mithila" className="cover" />
                        <h3>Floral Grace of Mithila</h3>
                        <p className="h-price">from ₹9000</p>
                    </Link>
                    <Link to="/paintings?category=Madhubani" className="h-card">
                        <img src={require('../assets/madhu_4.jpg')} alt="The Royal Pushp Gajraj" className="cover" />
                        <h3>The Royal Pushp Gajraj</h3>
                        <p className="h-price">from ₹11000</p>
                    </Link>
                </div>
            </section>

            {/* Landscape Paintings */}
            <section className="h-section">
                <div className="h-head">
                    <h2>Landscape Paintings</h2>
                    <Link to="/paintings?category=Landscape" className="h-viewall">View All →</Link>
                </div>

                <div className="h-grid-4">
                    <Link to="/paintings?category=Landscape" className="h-card">
                        <img src={require('../assets/land_1.avif')} alt="Majestic Snow Peaks" className="cover" />
                        <h3>Majestic Snow Peaks</h3>
                        <p className="h-price">from ₹38999</p>
                    </Link>
                    <Link to="/paintings?category=Landscape" className="h-card">
                        <img src={require('../assets/land_2.png')} alt="City of Moments" className="cover" />
                        <h3>City of Moments</h3>
                        <p className="h-price">from ₹27800</p>
                    </Link>
                    <Link to="/paintings?category=Landscape" className="h-card">
                        <img src={require('../assets/land_3.avif')} alt="City at Dusk" className="cover" />
                        <h3>City at Dusk</h3>
                        <p className="h-price">from ₹18000</p>
                    </Link>
                    <Link to="/paintings?category=Landscape" className="h-card">
                        <img src={require('../assets/land_4.avif')} alt="Valley of Red Dreams" className="cover" />
                        <h3>Valley of Red Dreams</h3>
                        <p className="h-price">from ₹20000</p>
                    </Link>
                </div>
            </section>

            {/* Browse by medium */}
            <section className="h-section">
                <div className="h-head center">
                    <h2>Browse by Medium</h2>
                </div>

                <div className="h-medium">
                    <Link  className="h-medium-box">
                        <img src={require('../assets/about_6.avif')} alt="Original Paintings"  />
                        <div className="h-overlay">
                            <h3>Original Paintings</h3>
                            <span>Shop now</span>
                        </div>
                    </Link>
                    <Link  className="h-medium-box">
                        <img src={require('../assets/about_8.webp')} alt="Fine Art Prints"  />
                        <div className="h-overlay">
                            <h3>Fine Art Prints</h3>
                            <span>Shop now</span>
                        </div>
                    </Link>
                </div>
            </section>

            {/* For buyers */}
            <section className="h-buyer">
                <div className="h-buyer-inner">
                    <p className="h-tag">FOR BUYERS</p>
                    <h2>Bring Original Art Home, Simply</h2>

                    <div className="h-steps">
                        <div className="h-step">
                            <span className="h-step-no">1</span>
                            <h3>Browse</h3>
                            <p>Search and filter art by style, price and artist.</p>
                        </div>
                        <div className="h-step">
                            <span className="h-step-no">2</span>
                            <h3>Choose</h3>
                            <p>View details, save favourites to your wishlist.</p>
                        </div>
                        <div className="h-step">
                            <span className="h-step-no">3</span>
                            <h3>Pay Safely</h3>
                            <p>Your money is held until the artwork reaches you.</p>
                        </div>
                        <div className="h-step">
                            <span className="h-step-no">4</span>
                            <h3>Receive</h3>
                            <p>Insured delivery with a signed certificate of authenticity.</p>
                        </div>
                    </div>

                    <ul className="h-benefits">
                        <li>✓ Original art for every budget</li>
                        <li>✓ Every artist is verified by admin</li>
                        <li>✓ Secure online payment</li>
                        <li>✓ Track your order anytime</li>
                    </ul>

                    <div className="h-buttons">
                        <Link to="/paintings" className="hero-btn">Start Buying</Link>
                        <Link to="/register" className="hero-btn">Create Buyer Account</Link>
                    </div>
                </div>
            </section>

            {/* Art Exhibitions */}
            <section className="h-section">
                <div className="h-head center">
                    <h2>Art Exhibitions</h2>
                    <p>Upcoming shows you can visit</p>
                </div>

                <div className="h-grid-3">
                    <div className="h-info-card">
                        <img src={require('../assets/exhib_1.jpg')} alt="Colors of India"  />
                        <div className="h-info-body">
                            <p className="h-date">15 – 30 Jan 2027</p>
                            <h3>Colors of India</h3>
                            <p>📍 Ahmedabad, Gujarat</p>
                        </div>
                    </div>
                    <div className="h-info-card">
                        <img src={require('../assets/exhib_2.jpg')} alt="Modern Abstracts"  />
                        <div className="h-info-body">
                            <p className="h-date">10 – 22 Feb 2027</p>
                            <h3>Modern Abstracts</h3>
                            <p>📍 Mumbai, Maharashtra</p>
                        </div>
                    </div>
                    <div className="h-info-card">
                        <img src={require('../assets/exhib_3.jpg')} alt="Faces & Stories"  />
                        <div className="h-info-body">
                            <p className="h-date">5 – 18 Mar 2027</p>
                            <h3>Faces & Stories</h3>
                            <p>📍 Delhi</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Museums to Visit */}
            <section className="h-section">
                <div className="h-head center">
                    <h2>Museums to Visit</h2>
                    <p>Places where art lives</p>
                </div>

                <div className="h-grid-3">
                    <div className="h-info-card">
                        <img src={require('../assets/mus_1.jpg')} alt="National Gallery of Modern Art"  />
                        <div className="h-info-body">
                            <p className="h-date">New Delhi</p>
                            <h3>National Gallery of Modern Art</h3>
                            <p>India's largest collection of modern and contemporary Indian art.</p>
                        </div>
                    </div>
                    <div className="h-info-card">
                        <img src={require('../assets/mus_2.jpg')} alt="Calico Museum of Textiles" />
                        <div className="h-info-body">
                            <p className="h-date">Ahmedabad</p>
                            <h3>Calico Museum of Textiles</h3>
                            <p>A famous museum of Indian textiles, crafts and traditional art.</p>
                        </div>
                    </div>
                    <div className="h-info-card">
                        <img src={require('../assets/mus_3.jpg')} alt="Jehangir Art Gallery" />
                        <div className="h-info-body">
                            <p className="h-date">Mumbai</p>
                            <h3>Jehangir Art Gallery</h3>
                            <p>A well known gallery space for exhibitions by Indian artists.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Reviews */}
            <section className="h-section">
                <div className="h-head center">
                    <h2>What People Say</h2>
                </div>

                <div className="h-grid-3">
                    <div className="h-review">
                        <p className="h-date">Buyer</p>
                        <p>“So easy to choose paintings and learn about the artists.”</p>
                        <h4>– Mayur S.</h4>
                    </div>
                    <div className="h-review">
                        <p className="h-date">Buyer</p>
                        <p>“I found a great painting within my budget and the whole process was very convenient.”</p>
                        <h4>– Leeladhar G.</h4>
                    </div>
                    <div className="h-review">
                        <p className="h-date">Artist</p>
                        <p>“Kalakriti gave me my own space to show my artwork to the whole world.”</p>
                        <h4>– A. B. Kaser</h4>
                    </div>
                </div>
            </section>

            {/* Artist banner */}
            <div className="artist-cta">
                <h2>Are You an Artist?</h2>
                <p>Showcase your portfolio, reach buyers worldwide and keep more of what you earn.</p>
                <Link to="/register" className="hero-btn">Join as an Artist</Link>
            </div>

            <Footer />
        </>
    );
}

export default Home;