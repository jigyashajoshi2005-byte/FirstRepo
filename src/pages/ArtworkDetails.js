import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Header from '../component/Header';
import Footer from '../component/Footer';

function ArtworkDetails() {
    const location = useLocation();
    const art = location.state ? location.state.art : null;

    if (!art) {
        return (
            <>
                <Header />
                <div className="det-wrap">
                    <h2>Painting not found</h2>
                    <Link to="/paintings">← Back to Paintings</Link>
                </div>
                <Footer />
            </>
        );
    }

    return (
        <>
            <Header />

            <div className="det-wrap">
                <Link to="/paintings" className="det-back">← Back to Paintings</Link>

                <div className="det-grid">
                    <img src={art.img} alt={art.title} className="det-img" />

                    <div className="det-info">
                        <h1>{art.title}</h1>
                        <Link to={`/artist/${art.artist}`} className="det-seller">
                            <span className="avatar avatar-small">{art.artist.charAt(0)}</span>
                            <span>by {art.artist}</span>
                        </Link>

                        <p className="det-price">₹{art.price}</p>

                        <ul className="det-list">
                            <li>Category: {art.category}</li>
                            <li>Medium: Acrylic on canvas</li>
                            <li>Size: 24 x 24 inches</li>
                        </ul>

                        <p className="det-text">
                            An original handmade artwork, signed by the artist.
                        </p>

                        <div className="det-buttons">
                            <button className="det-add" onClick={() => alert("Added to cart")}>
                                Add to Cart
                            </button>
                            <button className="det-save" onClick={() => alert("Saved to favourites")}>
                                ♡ Save to Favourites
                            </button>
                        </div>
                    </div>
                </div>

                <div className="det-reviews">
                    <h2>Ratings & Reviews</h2>
                    <div className="det-review">
                        <p className="det-stars">★★★★★</p>
                        <p>Looks even better in my living room.</p>
                        <h4>– Mayur S.</h4>
                    </div>
                </div>
            </div>

            <Footer />
        </>
    );
}

export default ArtworkDetails;