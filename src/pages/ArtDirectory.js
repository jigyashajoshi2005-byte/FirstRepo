import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../component/Header';
import Footer from '../component/Footer';

function ArtDirectory() {
    const categories = [
        { name: 'Abstract', note: 'Expressive colors, textures, and modern forms.' },
        { name: 'Portrait', note: 'Human emotion, character, and expressive studies.' },
        { name: 'Landscape', note: 'Mountains, valleys, rivers, and everyday scenery.' },
        { name: 'Pop Art', note: 'Bold colors, graphic energy, contemporary pop themes.' },
        { name: 'Cubism', note: 'Geometric planes and multi-angle perspectives.' },
        { name: 'Madhubani', note: 'Traditional Mithila folk motifs and intricate linework.' }
    ];

    return (
        <>
            <Header />

            <div className="pg-hero">
                <h1>Art Directory</h1>
                <p>A quick index of art styles available in the Kalakriti gallery.</p>
            </div>

            <div className="pg-row">
                {categories.map((item) => (
                    <div className="pg-card" key={item.name}>
                        <h3>{item.name}</h3>
                        <p>{item.note}</p>
                        <div style={{ marginTop: '25px' }}>
                            <Link to={`/paintings?category=${encodeURIComponent(item.name)}`} className="pg-btn">
                                View {item.name}
                            </Link>
                        </div>
                    </div>
                ))}
            </div>

            <Footer />
        </>
    );
}

export default ArtDirectory;