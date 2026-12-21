import { Link } from "react-router-dom";

function Footer() {
    const handleSubscribe = (e) => {
        e.preventDefault();
        alert("Thank you for subscribing!");
        e.target.reset();
    };

    return (
        <>
            <footer className="site-footer">
                <div className="footer-group">
                    <div className="footer-column">
                        <h4>About Us</h4>

                        <ul>
                            <li><Link to="/about">About Kalakriti</Link></li>
                            <li><Link to="/our-team">Our Team</Link></li>
                            <li><Link to="/careers">Careers</Link></li>
                            <li><Link to="/story">StoryLTD</Link></li>
                            <li><Link to="/contact">Contact Us</Link></li>
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h4>Guide</h4>

                        <ul>
                            <li><Link to="/how-to-buy">How to Buy</Link></li>
                            <li><Link to="/how-to-sell">How to Sell</Link></li>
                            <li><Link to="/art-guide">Art Guide</Link></li>
                            <li><Link to="/art-directory">Art Directory</Link></li>
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h4>News & Events</h4>

                        <ul>
                            <li><Link to="/webinar">Webinar Series</Link></li>
                            <li><Link to="/blog">Kalakriti Blog</Link></li>
                            <li><Link to="/news">Kalakriti in the News</Link></li>
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h4>Legal</h4>
                        <ul>
                            <li><Link to="/privacy-policy">Privacy Policy</Link></li>
                            <li><Link to="/refund-policy">Refund Policy</Link></li>
                            <li><Link to="/terms-conditions">Terms & Conditions</Link></li>
                            <li><Link to="/authenticity-guarantee">Authenticity Guarantee</Link></li>
                            <li><Link to="/disclaimer">Disclaimer</Link></li>
                        </ul>
                    </div>

                    <div className="footer-column footer-news">
                        <h4>Newsletter</h4>
                        <p>Get new artworks, artist stories and events in your inbox.</p>

                        <form onSubmit={handleSubscribe}>
                            <input type="email" placeholder="Your Email" required />
                            <button type="submit">Subscribe</button>
                        </form>
                    </div>
                </div>
            </footer>
        </>
    )
}

export default Footer