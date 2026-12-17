import { TiShoppingCart } from "react-icons/ti";
import { FaSearch } from "react-icons/fa";
import { AiFillHeart } from "react-icons/ai";
import { Link } from "react-router-dom";

// Names shown in the Paintings dropdown
const categoryList = ["Abstract", "Portrait", "Landscape", "Pop Art", "Cubism", "Madhubani"];

function Header() {
    return (
        <header className="header">

            {/* Row 1: logo, search, icons */}
            <div className="header-top">
                <Link to="/" className="logo">Kalakriti</Link>

                <div className="search-box">
                    <FaSearch className="search" />
                    <input type="text" placeholder="Search for artists" className="srchbar" />
                </div>

                <div className="header-icons">
                    <AiFillHeart className="ic" />
                    <Link to="/mycart">
                        <TiShoppingCart className="ic" />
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

            {/* Row 2: navbar */}
            <nav className="nav">
                <Link to="/" className="link">Home</Link>
                 
                {/* Paintings tab with category dropdown */}
                <div className="dropdown">
                    <Link to="/paintings" className="link">Paintings ▾</Link>
                    <div className="dropdown-menu">
                        {categoryList.map((c) => (
                            <Link to={`/paintings?category=${c}`} key={c}>{c} Paintings</Link>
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