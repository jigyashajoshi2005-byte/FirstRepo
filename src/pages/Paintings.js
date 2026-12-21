import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Header from '../component/Header';
import Footer from '../component/Footer';
import { ARTWORKS } from './Artworks';

function Paintings() {
    const [searchParams, setSearchParams] = useSearchParams();
    const category = searchParams.get('category') || 'All';
    const [price, setPrice] = useState('all');
    const [sort, setSort] = useState('featured');
    const [uploadedList, setUploadedList] = useState(() => {
        try {
            const list = JSON.parse(localStorage.getItem('myPaintings')) || [];
            return Array.isArray(list) ? list : [];
        } catch {
            return [];
        }
    });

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

    function matchesFilter(art) {
        const catOk = category === 'All' || art.category === category;
        return catOk && matchesPrice(Number(art.price));
    }

    function deleteUploaded(idToRemove) {
        const updated = uploadedList.filter((item) => item.id !== idToRemove);
        setUploadedList(updated);
        localStorage.setItem('myPaintings', JSON.stringify(updated));
    }

    function resetFilters() {
        setSearchParams({});
        setPrice('all');
        setSort('featured');
    }

    const validUploads = uploadedList.filter(
        (art) => art && typeof art.img === 'string' && art.img.trim() !== ''
    );

    const combined = [
        ...ARTWORKS.map((art) => ({ ...art, isUploaded: false })),
        ...validUploads.map((art, index) => ({
            ...art,
            id: art.id || `upload-${index}`,
            isUploaded: true
        }))
    ];

    const filteredPaintings = combined.filter(matchesFilter);

    if (sort === 'low-high') {
        filteredPaintings.sort((a, b) => Number(a.price) - Number(b.price));
    } else if (sort === 'high-low') {
        filteredPaintings.sort((a, b) => Number(b.price) - Number(a.price));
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

                        <select value={sort} onChange={(e) => setSort(e.target.value)}>
                            <option value="featured">Sort: Featured</option>
                            <option value="low-high">Price: Low to High</option>
                            <option value="high-low">Price: High to Low</option>
                        </select>
                    </div>
                </div>

                {filteredPaintings.length === 0 ? (
                    <div className="det-wrap" style={{ textAlign: 'center' }}>
                        <h3>No paintings match these filters</h3>
                        <button type="button" className="chip active" onClick={resetFilters}>
                            Reset Filters
                        </button>
                    </div>
                ) : (
                    <div className="art-grid">
                        {filteredPaintings.map((art) => (
                            <div className="art-card" key={art.id}>
                                <Link to={`/artwork/${art.id}`} state={{ art }}>
                                    <img src={art.img} alt={art.title} className="cover" />
                                    <h3>{art.title}</h3>
                                    <p className="art-title">{art.artist}</p>
                                    <p className="art-price">
                                        from ₹{Number(art.price).toLocaleString('en-IN')}
                                    </p>
                                </Link>

                                {art.isUploaded && (
                                    <button
                                        type="button"
                                        className="adm-btn"
                                        onClick={() => deleteUploaded(art.id)}
                                    >
                                        Delete Upload
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <Footer />
        </>
    );
}

export default Paintings;