import React from 'react';
import Header from '../component/Header';
import Footer from '../component/Footer';

const team = [
    { name: "Aarav Mehta", role: "Founder & Curator", img: require('../assets/artist_1.jpg') },
    { name: "Meera Joshi", role: "Co-Founder & Operations", img: require('../assets/artist_2.jpg') },
    { name: "Rohan Patel", role: "Art Specialist", img: require('../assets/artist_3.jpg') },
    { name: "Anaya Kapoor", role: "Artist Relations", img: require('../assets/artist_4.jpg') },
];

function OurTeam() {
    return (
        <>
            <Header />

            <div className="art-wrap">
                <div className="art-head">
                    <h1>Our Team</h1>
                    <p>Meet the people behind Kalakriti.</p>
                </div>

                <div className="art-grid">
                    {team.map((person) => (
                        <div className="art-card artist-card" key={person.name}>
                            <img src={person.img} alt={person.name} className="cover" />
                            <h3>{person.name}</h3>
                            <p className="art-title">{person.role}</p>
                        </div>
                    ))}
                </div>
            </div>

            <Footer />
        </>
    );
}

export default OurTeam;