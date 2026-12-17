import React from 'react';
import { Link, useParams } from 'react-router-dom';
import Header from '../component/Header';
import Footer from '../component/Footer';

function ArtistProfile() {
    const { name } = useParams();
    const artistName = name || 'Artist';

    return (
        <>
            <Header />

            <div className="art-wrap">
                <div className="ap-head">
                    <div className="avatar">{artistName.charAt(0)}</div>
                    <div>
                        <h1>{artistName}</h1>
                        <p className="ap-city">📍 India</p>
                        <p className="ap-bio">Independent artist showcasing original works on Kalakriti.</p>
                    </div>
                </div>

                <h2 className="ap-title">Paintings by {artistName}</h2>

                <div className="art-grid">
                    {artistName === "Aadhya Mehta" && (
                        <div className="art-card">
                            <Link to="/artwork/1" state={{ art: { id: 1, title: "Colors of Dawn", artist: "Aadhya Mehta", category: "Abstract", price: 18000, img: require('../assets/artist_1.jpg') } }}>
                                <img src={require('../assets/about_1.jpg')} alt="Colors of Dawn" className="cover" />
                                <h3>Colors of Dawn</h3>
                                <p className="art-title">Abstract</p>
                                <p className="art-price">from ₹18000</p>
                            </Link>
                        </div>
                    )}

                    {artistName === "Meera Joshi" && (
                        <div className="art-card">
                            <Link to="/artwork/2" state={{ art: { id: 2, title: "Silent Gaze", artist: "Meera Joshi", category: "Portrait", price: 12000, img: require('../assets/about_2.jpg') } }}>
                                <img src={require('../assets/about_2.jpg')} alt="Silent Gaze" className="cover" />
                                <h3>Silent Gaze</h3>
                                <p className="art-title">Portrait</p>
                                <p className="art-price">from ₹12000</p>
                            </Link>
                        </div>
                    )}

                    {artistName === "Rohan Patel" && (
                        <div className="art-card">
                            <Link to="/artwork/3" state={{ art: { id: 3, title: "Village Morning", artist: "Rohan Patel", category: "Landscape", price: 25000, img: require('../assets/land_6.jpg') } }}>
                                <img src={require('../assets/land_6.jpg')} alt="Village Morning" className="cover" />
                                <h3>Village Morning</h3>
                                <p className="art-title">Landscape</p>
                                <p className="art-price">from ₹25000</p>
                            </Link>
                        </div>
                    )}

                    {artistName === "Isha Shah" && (
                        <div className="art-card">
                            <Link to="/artwork/4" state={{ art: { id: 4, title: "Pop Burst", artist: "Isha Shah", category: "Pop Art", price: 7000, img: require('../assets/artist_4.jpg') } }}>
                                <img src={require('../assets/about_5.webp')} alt="Pop Burst" className="cover" />
                                <h3>Pop Burst</h3>
                                <p className="art-title">Pop Art</p>
                                <p className="art-price">from ₹7000</p>
                            </Link>
                        </div>
                    )}

                    {artistName === "Kriti Verma" && (
                        <div className="art-card">
                            <Link to="/artwork/5" state={{ art: { id: 5, title: "Broken Faces", artist: "Kriti Verma", category: "Cubism", price: 15000, img: require('../assets/about_9.webp') } }}>
                                <img src={require('../assets/about_9.webp')} alt="Broken Faces" className="cover" />
                                <h3>Broken Faces</h3>
                                <p className="art-title">Cubism</p>
                                <p className="art-price">from ₹15000</p>
                            </Link>
                        </div>
                    )}

                    {artistName === "Aditya Kapoor" && (
                        <div className="art-card">
                            <Link to="/artwork/6" state={{ art: { id: 6, title: "Crimson Spark in Indigo", artist: "Aditya Kapoor", category: "Abstract", price: 30000, img: require('../assets/abs_1.jpg') } }}>
                                <img src={require('../assets/abs_1.jpg')} alt="Crimson Spark in Indigo" className="cover" />
                                <h3>Crimson Spark in Indigo</h3>
                                <p className="art-title">Abstract</p>
                                <p className="art-price">from ₹30000</p>
                            </Link>
                        </div>
                    )}

                    {artistName === "Soyli Saha" && (
                        <div className="art-card">
                            <Link to="/artwork/8" state={{ art: { id: 8, title: "Mriga Van Shobha", artist: "Soyli Saha", category: "Madhubani", price: 3899, img: require('../assets/seller_2.png') } }}>
                                <img src={require('../assets/seller_2.png')} alt="Mriga Van Shobha" className="cover" />
                                <h3>Mriga Van Shobha</h3>
                                <p className="art-title">Madhubani</p>
                                <p className="art-price">from ₹3899</p>
                            </Link>
                        </div>
                    )}

                    {artistName === "Bhairavi Chitrakar" && (
                        <div className="art-card">
                            <Link to="/artwork/13" state={{ art: { id: 13, title: "Floral Grace of Mithila", artist: "Bhairavi Chitrakar", category: "Madhubani", price: 9000, img: require('../assets/madhu_3.jpg') } }}>
                                <img src={require('../assets/madhu_3.jpg')} alt="Floral Grace of Mithila" className="cover" />
                                <h3>Floral Grace of Mithila</h3>
                                <p className="art-title">Madhubani</p>
                                <p className="art-price">from ₹9000</p>
                            </Link>
                        </div>
                    )}
                </div>
            </div>

            <Footer />
        </>
    );
}

export default ArtistProfile;