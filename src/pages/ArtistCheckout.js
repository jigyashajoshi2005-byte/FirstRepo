import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../component/Header';
import Footer from '../component/Footer';

function ArtistCheckout() {
    const navigate = useNavigate();

    const handlePay = (e) => {
        e.preventDefault();
        alert("Payment successful! Welcome to Kalakriti.");
        navigate('/upload-painting');
    };

    return (
        <>
            <Header />

            <div className="co-wrap">

                {/* Left side: the form */}
                <form className="co-form" onSubmit={handlePay}>
                    <h2>Contact</h2>
                    <input className="co-input" type="email" placeholder="Email" required />
                    <input className="co-input" type="tel" placeholder="Phone number" required />

                    <h2>Artist details</h2>
                    <input className="co-input" type="text" placeholder="Full name" required />
                    <input className="co-input" type="text" placeholder="City" required />
                    <input className="co-input" type="text" placeholder="State" required />

                    <h2>Payment</h2>
                    <label className="co-option">
                        <input type="radio" name="pay" defaultChecked /> UPI
                    </label>
                    <label className="co-option">
                        <input type="radio" name="pay" /> Card
                    </label>
                    <label className="co-option">
                        <input type="radio" name="pay" /> Net Banking
                    </label>

                    <button type="submit" className="co-pay">Pay ₹999</button>
                    <p className="demo-note">Demo payment: no money is charged.</p>
                </form>

                {/* Right side: order summary */}
                <div className="co-summary">
                    <h2>Order summary</h2>

                    <div className="co-row">
                        <span>Artist Registration (1 year)</span>
                        <span>₹999</span>
                    </div>
                    <div className="co-row co-old">
                        <span>Normal price</span>
                        <span>₹1,499</span>
                    </div>
                    <div className="co-row">
                        <span>Taxes</span>
                        <span>Included</span>
                    </div>
                    <div className="co-row co-total">
                        <span>Total</span>
                        <span>₹999</span>
                    </div>
                </div>

            </div>

            <Footer />
        </>
    );
}

export default ArtistCheckout;