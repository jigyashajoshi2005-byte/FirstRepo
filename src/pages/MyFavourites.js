import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../component/Header';
import Footer from '../component/Footer';

function MyFavourites() {
    const [items, setItems] = useState(
        JSON.parse(localStorage.getItem('kalakritiFavourites')) || []
    );

    function removeItem(indexToRemove) {
        const updated = items.filter((_, index) => index !== indexToRemove);
        setItems(updated);
        localStorage.setItem('kalakritiFavourites', JSON.stringify(updated));
    }

    return (
        <>
            <Header />

            <div className="art-wrap">
                <div className="art-head">
                    <h1>My Favourites</h1>
                    <p>Your saved favourite paintings.</p>
                </div>

                {items.length === 0 && (
                    <div className="det-wrap">
                        <h2>No favourite paintings yet</h2>
                        <Link to="/paintings" className="hero-btn">Browse Paintings</Link>
                    </div>
                )}

                {items.length > 0 && (
                    <div className="art-grid">
                        {items.map((art, index) => (
                            <div className="art-card" key={`${art.id}-${index}`}>
                                <Link to={`/artwork/${art.id}`} state={{ art }}>
                                    <img src={art.img} alt={art.title} className="cover" />
                                    <h3>{art.title}</h3>
                                    <p className="art-title">{art.artist}</p>
                                    <p className="art-price">₹{art.price}</p>
                                </Link>
                                <button className="adm-btn no" onClick={() => removeItem(index)}>
                                    Remove
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <Footer />
        </>
    );
}

export default MyFavourites;