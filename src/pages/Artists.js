import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../component/Header';
import Footer from '../component/Footer';

function Artists() {
    return (
        <>
            <Header />

            <div className="art-wrap">
                <div className="art-head">
                    <h1>Top Selling Artists</h1>
                    <p>Discover featured artists and explore their artworks.</p>
                </div>

                <div className="art-grid">
                    <div className="art-card">
                        <Link to="/artist/Aadhya Mehta">
                            <img src={require('../assets/artist_1.jpg')} alt="Aadhya Mehta" className="cover" />
                            <h3>Aadhya Mehta</h3>
                            <p className="art-title">Abstract</p>
                        </Link>
                    </div>

                    <div className="art-card">
                        <Link to="/artist/Meera Joshi">
                            <img src={require('../assets/artist_2.jpg')} alt="Meera Joshi" className="cover" />
                            <h3>Meera Joshi</h3>
                            <p className="art-title">Portrait</p>
                        </Link>
                    </div>

                    <div className="art-card">
                        <Link to="/artist/Rohan Patel">
                            <img src={require('../assets/artist_3.jpg')} alt="Rohan Patel" className="cover" />
                            <h3>Rohan Patel</h3>
                            <p className="art-title">Landscape</p>
                        </Link>
                    </div>

                    <div className="art-card">
                        <Link to="/artist/Isha Shah">
                            <img src={require('../assets/artist_4.jpg')} alt="Isha Shah" className="cover" />
                            <h3>Isha Shah</h3>
                            <p className="art-title">Pop Art</p>
                        </Link>
                    </div>

                    <div className="art-card">
                        <Link to="/artist/Kriti Verma">
                            <img src={require('../assets/artist_5.jpg')} alt="Kriti Verma" className="cover" />
                            <h3>Kriti Verma</h3>
                            <p className="art-title">Cubism</p>
                        </Link>
                    </div>

                    <div className="art-card">
                        <Link to="/artist/Aditya Kapoor">
                            <img src={require('../assets/artist_6.jpg')} alt="Aditya Kapoor" className="cover" />
                            <h3>Aditya Kapoor</h3>
                            <p className="art-title">Abstract</p>
                        </Link>
                    </div>

                    <div className="art-card">
                        <Link to="/artist/Soyli Saha">
                            <img src={require('../assets/artist_7.jpg')} alt="Soyli Saha" className="cover" />
                            <h3>Soyli Saha</h3>
                            <p className="art-title">Madhubani</p>
                        </Link>
                    </div>

                    <div className="art-card">
                        <Link to="/artist/Bhairavi Chitrakar">
                            <img src={require('../assets/artist_8.jpg')} alt="Bhairavi Chitrakar" className="cover" />
                            <h3>Bhairavi Chitrakar</h3>
                            <p className="art-title">Madhubani</p>
                        </Link>
                    </div>
                </div>
            </div>

            <Footer />
        </>
    );
}

export default Artists;