import React, { useEffect, useState } from 'react';
import { TiShoppingCart } from "react-icons/ti";
import { FaSearch } from "react-icons/fa";
import { AiFillHeart } from "react-icons/ai";
import { Link, useNavigate } from "react-router-dom";
import { ARTWORKS } from "../pages/Artworks";

const categories = ["Abstract", "Portrait", "Landscape", "Pop Art", "Cubism", "Madhubani"];

function getCount(key) {
    try {
        const list = JSON.parse(localStorage.getItem(key)) || [];
        return Array.isArray(list) ? list.length : 0;
    } catch {
        return 0;
    }
}

function Header() {
    const [search, setSearch] = useState("");
    const [cartCount, setCartCount] = useState(() => getCount("kalakritiCart"));
    const [favCount, setFavCount] = useState(() => getCount("kalakritiFavourites"));
    const navigate = useNavigate();

    useEffect(() => {
        function syncCounts() {
            setCartCount(getCount("kalakritiCart"));
            setFavCount(getCount("kalakritiFavourites"));
        }

        window.addEventListener("storage", syncCounts);
        window.addEventListener("kalakriti-storage-update", syncCounts);
        return () => {
            window.removeEventListener("storage", syncCounts);
            window.removeEventListener("kalakriti-storage-update", syncCounts);
        };
    }, []);

    const results = ARTWORKS.filter(art =>
        art.title.toLowerCase().includes(search.toLowerCase()) ||
        art.artist.toLowerCase().includes(search.toLowerCase())
    );

    const categoryResults = categories.filter(category =>
        category.toLowerCase().includes(search.toLowerCase())
    );

    function handleSearch(e) {
        e.preventDefault();

        if (results.length > 0) {
            navigate(`/artwork/${results[0].id}`, { state: { art: results[0] } });
        } else if (categoryResults.length > 0) {
            navigate(`/paintings?category=${encodeURIComponent(categoryResults[0])}`);
        } else {
            navigate("/paintings");
        }

        setSearch("");
    }

    return (
        <header className="header">
            <div className="header-top">
                <Link to="/" className="logo">Kalakriti</Link>

                <div className="search-box">
                    <form onSubmit={handleSearch} className="search-form">
                        <FaSearch className="search" />
                        <input
                            type="text"
                            placeholder="Search paintings, artists, styles..."
                            className="srchbar"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </form>

                    {search && (
                        <div className="search-results">
                            {results.map(art => (
                                <Link
                                    key={art.id}
                                    to={`/artwork/${art.id}`}
                                    state={{ art }}
                                    onClick={() => setSearch("")}
                                >
                                    {art.title} - {art.artist}
                                </Link>
                            ))}

                            {categoryResults.map(category => (
                                <Link
                                    key={category}
                                    to={`/paintings?category=${encodeURIComponent(category)}`}
                                    onClick={() => setSearch("")}
                                >
                                    {category} Paintings
                                </Link>
                            ))}

                            {results.length === 0 && categoryResults.length === 0 && (
                                <p>No results found</p>
                            )}
                        </div>
                    )}
                </div>

                <div className="header-icons">
                    <Link to="/myfav" className="icon-badge-wrap">
                        <AiFillHeart className="ic" />
                        {favCount > 0 && <span className="badge">{favCount}</span>}
                    </Link>

                    <Link to="/mycart" className="icon-badge-wrap">
                        <TiShoppingCart className="ic" />
                        {cartCount > 0 && <span className="badge">{cartCount}</span>}
                    </Link>

                    <div className="dropdown">
                        <span className="header-btn" tabIndex="0">Login ▾</span>
                        <div className="dropdown-menu">
                            <Link to="/login">Login</Link>
                            <Link to="/register">Register</Link>
                        </div>
                    </div>
                </div>
            </div>

            <nav className="nav">
                <Link to="/" className="link">Home</Link>

                <div className="dropdown">
                    <Link to="/paintings" className="link">Paintings ▾</Link>
                    <div className="dropdown-menu">
                        {categories.map(category => (
                            <Link to={`/paintings?category=${encodeURIComponent(category)}`} key={category}>
                                {category} Paintings
                            </Link>
                        ))}
                    </div>
                </div>

                <Link to="/artist" className="link">Top Artists</Link>
                <Link to="/sell-paintings" className="link">Sell Paintings</Link>
                <Link to="/contact" className="link">Contact</Link>
            </nav>
        </header>
    );
}

export default Header;