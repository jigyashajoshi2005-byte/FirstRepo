import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Header from '../component/Header';
import Footer from '../component/Footer';

function Paintings() {
    const [searchParams, setSearchParams] = useSearchParams();
    const category = searchParams.get('category') || 'All';
    const [price, setPrice] = useState('all');

    function selectCategory(cat) {
        if (cat === 'All') {
            setSearchParams({});
        } else {
            setSearchParams({ category: cat });
        }
    }

    function matchesPrice(amount) {
        if (price === 'low') return amount < 10000;
        if (price === 'mid') return amount >= 10000 && amount <= 25000;
        if (price === 'high') return amount > 25000;
        return true;
    }

    function showCard(artCategory, amount) {
        const catOk = category === 'All' || artCategory === category;
        return catOk && matchesPrice(amount);
    }

    return (
        <>
            <Header />

            <div className="art-wrap">
                <div className="art-head">
                    <h1>{category === 'All' ? 'All Paintings' : category + ' Paintings'}</h1>
                    <p>Explore original paintings from independent artists across India.</p>
                </div>

                <div className="art-filters">
                    <div className="cat-list">
                        {["All", "Abstract", "Portrait", "Landscape", "Pop Art", "Cubism", "Madhubani"].map((cat) => (
                            <button
                                key={cat}
                                className={cat === category ? 'chip active' : 'chip'}
                                onClick={() => selectCategory(cat)}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    <div className="art-selects">
                        <select value={price} onChange={(e) => setPrice(e.target.value)}>
                            <option value="all">All Prices</option>
                            <option value="low">Under ₹10,000</option>
                            <option value="mid">₹10,000 - ₹25,000</option>
                            <option value="high">Above ₹25,000</option>
                        </select>
                    </div>
                </div>

                <div className="art-grid">
                    {showCard("Abstract", 18000) && (
                        <div className="art-card">
                            <Link to="/artwork/1" state={{ art: { id: 1, title: "Colors of Dawn", artist: "Aarav Mehta", category: "Abstract", price: 18000, img: require('../assets/about_1.jpg') } }}>
                                <img src={require('../assets/about_1.jpg')} alt="Colors of Dawn" className="cover" />
                                <h3>Colors of Dawn</h3>
                                <p className="art-title">Aarav Mehta</p>
                                <p className="art-price">from ₹18,000</p>
                            </Link>
                        </div>
                    )}

                    {showCard("Portrait", 12000) && (
                        <div className="art-card">
                            <Link to="/artwork/2" state={{ art: { id: 2, title: "Silent Gaze", artist: "Meera Joshi", category: "Portrait", price: 12000, img: require('../assets/about_2.jpg') } }}>
                                <img src={require('../assets/about_2.jpg')} alt="Silent Gaze" className="cover" />
                                <h3>Silent Gaze</h3>
                                <p className="art-title">Meera Joshi</p>
                                <p className="art-price">from ₹12,000</p>
                            </Link>
                        </div>
                    )}

                    {showCard("Landscape", 25000) && (
                        <div className="art-card">
                            <Link to="/artwork/3" state={{ art: { id: 3, title: "Village Morning", artist: "Rohan Patel", category: "Landscape", price: 25000, img: require('../assets/land_6.jpg') } }}>
                                <img src={require('../assets/land_6.jpg')} alt="Village Morning" className="cover" />
                                <h3>Village Morning</h3>
                                <p className="art-title">Rohan Patel</p>
                                <p className="art-price">from ₹25,000</p>
                            </Link>
                        </div>
                    )}

                    {showCard("Pop Art", 7000) && (
                        <div className="art-card">
                            <Link to="/artwork/4" state={{ art: { id: 4, title: "Pop Burst", artist: "Ishaan Shah", category: "Pop Art", price: 7000, img: require('../assets/about_5.webp') } }}>
                                <img src={require('../assets/about_5.webp')} alt="Pop Burst" className="cover" />
                                <h3>Pop Burst</h3>
                                <p className="art-title">Ishaan Shah</p>
                                <p className="art-price">from ₹7,000</p>
                            </Link>
                        </div>
                    )}

                    {showCard("Cubism", 15000) && (
                        <div className="art-card">
                            <Link to="/artwork/5" state={{ art: { id: 5, title: "Broken Faces", artist: "Karan Verma", category: "Cubism", price: 15000, img: require('../assets/about_9.webp') } }}>
                                <img src={require('../assets/cubism_1.jpg')} alt="Broken Faces" className="cover" />
                                <h3>Broken Faces</h3>
                                <p className="art-title">Karan Verma</p>
                                <p className="art-price">from ₹15,000</p>
                            </Link>
                        </div>
                    )}

                    {showCard("Abstract", 30000) && (
                        <div className="art-card">
                            <Link to="/artwork/6" state={{ art: { id: 6, title: "Crimson Spark in Indigo", artist: "Anaya Kapoor", category: "Abstract", price: 30000, img: require('../assets/abs_1.jpg') } }}>
                                <img src={require('../assets/abs_1.jpg')} alt="Crimson Spark in Indigo" className="cover" />
                                <h3>Crimson Spark in Indigo</h3>
                                <p className="art-title">Anaya Kapoor</p>
                                <p className="art-price">from ₹30,000</p>
                            </Link>
                        </div>
                    )}

                    {showCard("Landscape", 18000) && (
                        <div className="art-card">
                            <Link to="/artwork/7" state={{ art: { id: 7, title: "Mountains and Lake", artist: "Rohan Patel", category: "Landscape", price: 18000, img: require('../assets/land_5.jpg') } }}>
                                <img src={require('../assets/land_5.jpg')} alt="Mountains and Lake" className="cover" />
                                <h3>Mountains and Lake</h3>
                                <p className="art-title">Rohan Patel</p>
                                <p className="art-price">from ₹18,000</p>
                            </Link>
                        </div>
                    )}

                    {showCard("Madhubani", 3899) && (
                        <div className="art-card">
                            <Link to="/artwork/8" state={{ art: { id: 8, title: "Mriga Van Shobha", artist: "Soyli Saha", category: "Madhubani", price: 3899, img: require('../assets/seller_2.png') } }}>
                                <img src={require('../assets/seller_2.png')} alt="Mriga Van Shobha" className="cover" />
                                <h3>Mriga Van Shobha</h3>
                                <p className="art-title">Soyli Saha</p>
                                <p className="art-price">from ₹3,899</p>
                            </Link>
                        </div>
                    )}

                    {showCard("Abstract", 2999) && (
                        <div className="art-card">
                            <Link to="/artwork/9" state={{ art: { id: 9, title: "Chromatic Peaks of Life", artist: "Ishaan Shah", category: "Abstract", price: 2999, img: require('../assets/seller_3.avif') } }}>
                                <img src={require('../assets/seller_3.avif')} alt="Chromatic Peaks of Life" className="cover" />
                                <h3>Chromatic Peaks of Life</h3>
                                <p className="art-title">Ishaan Shah</p>
                                <p className="art-price">from ₹2,999</p>
                            </Link>
                        </div>
                    )}

                    {showCard("Pop Art", 2999) && (
                        <div className="art-card">
                            <Link to="/artwork/10" state={{ art: { id: 10, title: "Afrocentric Abstract Pop Ar", artist: "Aditya Mehta", category: "Pop Art", price: 2999, img: require('../assets/pop_3.jpg') } }}>
                                <img src={require('../assets/pop_3.jpg')} alt="Pop Burst 2" className="cover" />
                                <h3>Afrocentric Abstract Pop Art</h3>
                                <p className="art-title">Osnat Tzadok</p>
                                <p className="art-price">from ₹2,870</p>
                            </Link>
                        </div>
                    )}

                    {showCard("Madhubani", 2999) && (
                        <div className="art-card">
                            <Link to="/artwork/11" state={{ art: { id: 11, title: "Gond Forest Chronicles", artist: "Soyli Saha", category: "Madhubani", price: 2999, img: require('../assets/madhu_1.avif') } }}>
                                <img src={require('../assets/madhu_1.avif')} alt="Gond Forest Chronicles" className="cover" />
                                <h3>Gond Forest Chronicles</h3>
                                <p className="art-title">Soyli Saha</p>
                                <p className="art-price">from ₹2,999</p>
                            </Link>
                        </div>
                    )}

                    {showCard("Madhubani", 3899) && (
                        <div className="art-card">
                            <Link to="/artwork/12" state={{ art: { id: 12, title: "Pakshi Lok Rang", artist: "Soyli Saha", category: "Madhubani", price: 3899, img: require('../assets/madhu_2.png') } }}>
                                <img src={require('../assets/madhu_2.png')} alt="Pakshi Lok Rang" className="cover" />
                                <h3>Pakshi Lok Rang</h3>
                                <p className="art-title">Soyli Saha</p>
                                <p className="art-price">from ₹3,899</p>
                            </Link>
                        </div>
                    )}

                    {showCard("Madhubani", 9000) && (
                        <div className="art-card">
                            <Link to="/artwork/13" state={{ art: { id: 13, title: "Floral Grace of Mithila", artist: "Bhaskar Chitrakar", category: "Madhubani", price: 9000, img: require('../assets/madhu_3.jpg') } }}>
                                <img src={require('../assets/madhu_3.jpg')} alt="Floral Grace of Mithila" className="cover" />
                                <h3>Floral Grace of Mithila</h3>
                                <p className="art-title">Bhaskar Chitrakar</p>
                                <p className="art-price">from ₹9,000</p>
                            </Link>
                        </div>
                    )}

                    {showCard("Madhubani", 11000) && (
                        <div className="art-card">
                            <Link to="/artwork/14" state={{ art: { id: 14, title: "The Royal Pushp Gajraj", artist: "Bhaskar Chitrakar", category: "Madhubani", price: 11000, img: require('../assets/madhu_4.jpg') } }}>
                                <img src={require('../assets/madhu_4.jpg')} alt="The Royal Pushp Gajraj" className="cover" />
                                <h3>The Royal Pushp Gajraj</h3>
                                <p className="art-title">Bhaskar Chitrakar</p>
                                <p className="art-price">from ₹11,000</p>
                            </Link>
                        </div>
                    )}

                    {showCard("Landscape", 22000) && (
                        <div className="art-card">
                            <Link to="/artwork/15" state={{ art: { id: 15, title: "Golden Valley", artist: "Rohan Patel", category: "Landscape", price: 22000, img: require('../assets/land_1.avif') } }}>
                                <img src={require('../assets/land_1.avif')} alt="Golden Valley" className="cover" />
                                <h3>Golden Valley</h3>
                                <p className="art-title">Rohan Patel</p>
                                <p className="art-price">from ₹22,000</p>
                            </Link>
                        </div>
                    )}

                    {showCard("Landscape", 19000) && (
                        <div className="art-card">
                            <Link to="/artwork/16" state={{ art: { id: 16, title: "Misty Hills", artist: "Rohan Patel", category: "Landscape", price: 19000, img: require('../assets/land_2.png') } }}>
                                <img src={require('../assets/land_2.png')} alt="Misty Hills" className="cover" />
                                <h3>Misty Hills</h3>
                                <p className="art-title">Rohan Patel</p>
                                <p className="art-price">from ₹19,000</p>
                            </Link>
                        </div>
                    )}

                    {showCard("Landscape", 14000) && (
                        <div className="art-card">
                            <Link to="/artwork/17" state={{ art: { id: 17, title: "River Bend", artist: "Rohan Patel", category: "Landscape", price: 14000, img: require('../assets/land_3.avif') } }}>
                                <img src={require('../assets/land_3.avif')} alt="River Bend" className="cover" />
                                <h3>River Bend</h3>
                                <p className="art-title">Rohan Patel</p>
                                <p className="art-price">from ₹14,000</p>
                            </Link>
                        </div>
                    )}

                    {showCard("Landscape", 27000) && (
                        <div className="art-card">
                            <Link to="/artwork/18" state={{ art: { id: 18, title: "Evening Lake", artist: "Rohan Patel", category: "Landscape", price: 27000, img: require('../assets/land_4.avif') } }}>
                                <img src={require('../assets/land_4.avif')} alt="Evening Lake" className="cover" />
                                <h3>Evening Lake</h3>
                                <p className="art-title">Rohan Patel</p>
                                <p className="art-price">from ₹27,000</p>
                            </Link>
                        </div>
                    )}

                    {showCard("Abstract", 2999) && (
                        <div className="art-card">
                            <Link to="/artwork/19" state={{ art: { id: 19, title: "Bloom Burst", artist: "Anaya Kapoor", category: "Abstract", price: 2999, img: require('../assets/abs_2.png') } }}>
                                <img src={require('../assets/abs_2.png')} alt="Bloom Burst" className="cover" />
                                <h3>Bloom Burst</h3>
                                <p className="art-title">Anaya Kapoor</p>
                                <p className="art-price">from ₹2,999</p>
                            </Link>
                        </div>
                    )}
                    {showCard("Cubism", 15000) && (
                        <div className="art-card">
                            <Link to="/artwork/20" state={{ art: { id: 20, title: "Broken Faces", artist: "Kalyani Kolyi", category: "Cubism", price: 10000, img: require('../assets/cubism_2.jpg') } }}>
                                <img src={require('../assets/cubism_2.jpg')} alt="Broken Faces" className="cover" />
                                <h3>Three Musicians</h3>
                                <p className="art-title">Kalyani Kolyi</p>
                                <p className="art-price">from ₹10,000</p>
                            </Link>
                        </div>
                    )}

                    {showCard("Cubism", 15000) && (
                        <div className="art-card">
                            <Link to="/artwork/21" state={{ art: { id: 21, title: "Broken Faces", artist: "Sheran Tomar", category: "Cubism", price: 19000, img: require('../assets/cubism_3.jpg') } }}>
                                <img src={require('../assets/cubism_3.jpg')} alt="Broken Faces" className="cover" />
                                <h3>Women with Flower Hat</h3>
                                <p className="art-title">Sheran Tomar</p>
                                <p className="art-price">from ₹19,000</p>
                            </Link>
                        </div>
                    )}

                    {showCard("Cubism", 21000) && (
                        <div className="art-card">
                            <Link to="/artwork/22" state={{ art: { id: 22, title: "Broken Faces", artist: "Sheran Tomar", category: "Cubism", price: 21000, img: require('../assets/cubism_4.webp') } }}>
                                <img src={require('../assets/cubism_4.webp')} alt="Broken Faces" className="cover" />
                                <h3>Picasso at Diamond Head </h3>
                                <p className="art-title">Jinni Patel</p>
                                <p className="art-price">from ₹21,000</p>
                            </Link>
                        </div>
                    )}

                    {showCard("Pop Art", 2999) && (
                        <div className="art-card">
                            <Link to="/artwork/23" state={{ art: { id: 23, title: "", artist: "Aditya Mehta", category: "Pop Art", price: 2099, img: require('../assets/pop_1.jpg') } }}>
                                <img src={require('../assets/pop_1.jpg')} alt="Pop Burst 2" className="cover" />
                                <h3>Don't Look Away</h3>
                                <p className="art-title">Rafal Stach Kozina</p>
                                <p className="art-price">from ₹2,099</p>
                            </Link>
                        </div>
                    )}

                    {showCard("Pop Art", 2999) && (
                        <div className="art-card">
                            <Link to="/artwork/24" state={{ art: { id: 24, title: " Vivid Batman", artist: "Aditya Mehta", category: "Pop Art", price: 1999, img: require('../assets/pop_2.jpg') } }}>
                                <img src={require('../assets/pop_2.jpg')} alt="Pop Burst 2" className="cover" />
                                <h3> Vivid Batman</h3>
                                <p className="art-title">Ahmad Kadi</p>
                                <p className="art-price">from ₹1,999</p>
                            </Link>
                        </div>
                    )}
                </div>
            </div>

            <Footer />
        </>
    );
}

export default Paintings;