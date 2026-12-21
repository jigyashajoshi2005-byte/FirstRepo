import React from 'react';
import Header from '../component/Header';
import Footer from '../component/Footer';

function Careers() {
    return (
        <>
            <Header />

            <div className="pg-hero">
                <h1>Careers</h1>
                <p>Join the team that connects artists with art lovers.</p>
            </div>

            <div className="pg-box">
                <div className="pg-line">
                    <div><h3>Art Curator</h3><p>Ahmedabad, Gujarat | Full time</p></div>
                    <a href="/contact" className="pg-btn">Apply Now</a>
                </div>
                <div className="pg-line">
                    <div><h3>Artist Relations Executive</h3><p>Ahmedabad, Gujarat | Full time</p></div>
                    <a href="/contact" className="pg-btn">Apply Now</a>
                </div>
                <div className="pg-line">
                    <div><h3>React Developer</h3><p>Remote | Internship</p></div>
                    <a href="/contact" className="pg-btn">Apply Now</a>
                </div>
            </div>

            <div className="pg-box">
                <h3>Do not see your role?</h3>
                <p>Email your resume to hello@kalakriti.com and we will keep it for future openings.</p>
            </div>

            <Footer />
        </>
    );
}

export default Careers;