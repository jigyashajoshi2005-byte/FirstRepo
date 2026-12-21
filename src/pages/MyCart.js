import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../component/Header';
import Footer from '../component/Footer';

function MyCart() {
    const [items, setItems] = useState(
        JSON.parse(localStorage.getItem('kalakritiCart')) || []
    );

    function removeItem(indexToRemove) {
        const updated = items.filter((_, index) => index !== indexToRemove);
        setItems(updated);
        localStorage.setItem('kalakritiCart', JSON.stringify(updated));
    }

    let total = 0;
    for (let i = 0; i < items.length; i++) {
        total = total + Number(items[i].price);
    }

    return (
        <>
            <Header />

            <div className="art-wrap">
                <div className="art-head">
                    <h1>My Cart</h1>
                    <p>Review your selected paintings before payment.</p>
                </div>

                {items.length === 0 && (
                    <div className="det-wrap">
                        <h2>Your cart is empty</h2>
                        <Link to="/paintings" className="hero-btn">Browse Paintings</Link>
                    </div>
                )}

                {items.length > 0 && (
                    <div>
                        <div className="art-grid">
                            {items.map((art, index) => (
                                <div className="art-card" key={`${art.id}-${index}`}>
                                    <img src={art.img} alt={art.title} className="cover" />
                                    <h3>{art.title}</h3>
                                    <p className="art-title">{art.artist}</p>
                                    <p className="art-price">₹{art.price}</p>
                                    <button className="adm-btn no" onClick={() => removeItem(index)}>
                                        Remove
                                    </button>
                                </div>
                            ))}
                        </div>

                        <div className="co-summary">
                            <h2>Total: ₹{total}</h2>
                            <div style={{ marginTop: '16px' }}>
                                <Link to="/payment" state={{ total }} className="co-pay">
                                    Proceed to Payment
                                </Link>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            <Footer />
        </>
    );
}

export default MyCart;