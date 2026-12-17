import { Link } from "react-router-dom";

function Footer() {
    return (
        <>
            <footer className="site-footer">
                <div className="footer-group">
                    <div className="footer-column">
                        <h4>About Us</h4>

                        <ul>
                            <li><Link to="/about">About Kalakriti</Link></li>
                            <li><Link to="/our-team">Our Team</Link></li>
                            <li><a href="">Careers</a></li>
                            <li><a href="">StoryLTD</a></li>
                            <li><Link to="/contact">Contact Us</Link></li>
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h4>Guide </h4>

                        <ul>
                            <li><a href="">How to Buy</a></li>
                            <li><a href="">How to Sell</a></li>
                            <li><a href="">Art Guide</a></li>
                            <li><a href="">Art Directory</a></li>

                        </ul>
                    </div>

                    <div className="footer-column">
                        <h4>Services</h4>

                        <ul>
                            <li><a href="">Art Advisory</a></li>
                            <li><a href="">Private Sales</a></li>
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h4>News & Events</h4>

                        <ul>
                            <li><a href="">Webinar Series</a></li>
                            <li><a href="">Kalakriti Blog </a></li>
                            <li><a href="">Kalakriti in the News</a></li>
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h4>  Properties </h4>

                        <ul>
                            <li><a href="">Conditions for Sale</a></li>
                            <li><a href="">Property Archive</a></li>
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h4>Legal</h4>
                        <ul>
                            <li><a href="">Privacy Policy</a></li>
                            <li><a href="">Refund Policy</a></li>
                            <li><a href="">Terms & Conditions</a></li>
                            <li><a href="">Authenticity Guarantee</a></li>
                            <li><a href="">Disclaimer</a></li>
                        </ul>
                    </div>
                </div>
            </footer>
        </>
    )
}

export default Footer