import React from 'react';
import Header from '../component/Header';
import Footer from '../component/Footer';

function Contact() {
    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Thank you! We will contact you soon.");
        e.target.reset();
    };

    return (
        <>
            <Header />

            {/* Top banner with image */}
            <div className="contact-banner">
                <img src={require('../assets/contact_img.jpg')} alt="Art gallery" />
                <div className="contact-banner-text">
                    <h1>Contact Us</h1>
                    <p>Questions about an artwork, an order, or want to sell your art? We'd love to hear from you.</p>
                </div>
            </div>

            {/* Info boxes */}
            <div className="contact-info">
                <div className="info-box">
                    <h3>📍 Visit Us</h3>
                    <p>Art Street, Ahmedabad, Gujarat</p>
                </div>
                <div className="info-box">
                    <h3>📧 Email</h3>
                    <p>hello@kalakriti.com</p>
                </div>
                <div className="info-box">
                    <h3>📞 Call</h3>
                    <p>+91 98765 43210</p>
                </div>
            </div>

            {/* Form */}
            <form className="contact-form" onSubmit={handleSubmit}>
                <h2>Send a Message</h2>
                <input type="text" placeholder="Your Name" required />
                <input type="email" placeholder="Your Email" required />
                <select>
                    <option>I want to buy art</option>
                    <option>I want to sell my art (become an artist)</option>
                    <option>Order or payment support</option>
                    <option>Other question</option>
                </select>
                <textarea rows="5" placeholder="Your Message" required></textarea>
                <button type="submit">Send Message</button>
            </form>

            <Footer />
        </>
    );
}

export default Contact;