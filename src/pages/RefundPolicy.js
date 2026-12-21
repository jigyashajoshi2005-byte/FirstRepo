import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../component/Header';
import Footer from '../component/Footer';

function RefundPolicy() {
    return (
        <>
            <Header />

            <div className="pg-hero">
                <h1>Refund Policy</h1>
                <p>Clear guidelines on cancellations, returns, and refunds.</p>
            </div>

            <div className="pg-box">
                <h3>Order Cancellations</h3>
                <p>Orders can be cancelled before the artwork is packed and dispatched by the artist.</p>

                <h3>Damaged or Wrong Artwork</h3>
                <p>If your painting arrives damaged or does not match what you ordered, contact us within 7 days of delivery with clear photos.</p>

                <h3>Refund Processing</h3>
                <p>Once a return or claim is reviewed and approved, refunds are processed back to the original payment method within 7 to 10 business days.</p>

                <h3>Non-Returnable Items</h3>
                <p>Custom or commissioned artworks created specifically to a buyer's request cannot be returned unless damaged in transit.</p>

                <div style={{ marginTop: '24px' }}>
                    <Link to="/contact" className="pg-btn">Request Support</Link>
                </div>
            </div>

            <Footer />
        </>
    );
}

export default RefundPolicy;