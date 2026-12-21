import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../component/Header';
import Footer from '../component/Footer';

function ArtistCheckout() {
    const navigate = useNavigate();
    const [payMethod, setPayMethod] = useState('UPI');

    const handlePay = (e) => {
        e.preventDefault();
        alert("Payment successful! Welcome to Kalakriti.");
        navigate('/upload-painting');
    };

    return (
        <>
            <Header />

            <div className="co-wrap">
                <form className="co-form" onSubmit={handlePay}>
                    <h2>Contact</h2>
                    <input className="co-input" type="email" placeholder="Email" required />

                    <input
                        className="co-input"
                        type="tel"
                        placeholder="Phone number (10 digits)"
                        maxLength="10"
                        pattern="[0-9]{10}"
                        title="Please enter a valid 10-digit phone number"
                        required
                    />

                    <h2>Artist details</h2>
                    <input className="co-input" type="text" placeholder="Full name" required />
                    <input className="co-input" type="text" placeholder="City" required />
                    <input className="co-input" type="text" placeholder="State" required />

                    <h2>Payment</h2>
                    <label className="co-option">
                        <input
                            type="radio"
                            name="pay"
                            value="UPI"
                            checked={payMethod === 'UPI'}
                            onChange={(e) => setPayMethod(e.target.value)}
                        />
                        UPI
                    </label>
                    {payMethod === 'UPI' && (
                        <input
                            className="co-input"
                            type="text"
                            placeholder="Enter UPI ID (e.g. name@upi)"
                            required
                        />
                    )}

                    <label className="co-option">
                        <input
                            type="radio"
                            name="pay"
                            value="Card"
                            checked={payMethod === 'Card'}
                            onChange={(e) => setPayMethod(e.target.value)}
                        />
                        Card
                    </label>
                    {payMethod === 'Card' && (
                        <input
                            className="co-input"
                            type="text"
                            placeholder="Card number (demo)"
                            maxLength="19"
                            required
                        />
                    )}

                    <label className="co-option">
                        <input
                            type="radio"
                            name="pay"
                            value="Net Banking"
                            checked={payMethod === 'Net Banking'}
                            onChange={(e) => setPayMethod(e.target.value)}
                        />
                        Net Banking
                    </label>
                    {payMethod === 'Net Banking' && (
                        <select className="co-input" required>
                            <option value="">Select Bank</option>
                            <option>SBI</option>
                            <option>HDFC Bank</option>
                            <option>ICICI Bank</option>
                        </select>
                    )}

                    <button type="submit" className="co-pay">Pay ₹999</button>
                    <p className="demo-note">Demo payment: no money is charged.</p>
                </form>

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