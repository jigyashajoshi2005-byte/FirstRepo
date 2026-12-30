import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ArtistSidebar from "./ArtistSidebar";
import ArtistTopbar from "./ArtistTopbar";


// Upload Artwork must save paintings in localStorage under this name
const STORAGE_KEY = "artworks";

// Shown only until a real painting is saved
const sample = [
  {
    id: "sample",
    title: "Sample Painting",
    category: "Oil Painting",
    medium: "Oil on canvas",
    dimensions: "24 x 36 inches",
    price: 5000,
    status: "Available",
    description: "This is a sample to show how your artwork will look.",
  },
];

function read(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null;
  }
}

function getMyArtworks() {
  const all = read(STORAGE_KEY);
  if (!Array.isArray(all) || all.length === 0) return sample;

  const email = read("currentUser")?.email;
  return all.filter((art) => !art.artistEmail || art.artistEmail === email);
}

function Picture({ art }) {
  return art.image ? (
    <img src={art.image} alt={art.title} />
  ) : (
    <div className="ad-no-image">No image</div>
  );
}

function MyArtworks() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [artworks] = useState(getMyArtworks);
  const [selected, setSelected] = useState(null);

  // Filter artworks using the topbar search input
  const q = searchQuery.toLowerCase();
  const filteredArtworks = artworks.filter((art) =>
    `${art.title || ""} ${art.category || ""}`.toLowerCase().includes(q)
  );

  return (
    <div className="ad-layout">
      <ArtistSidebar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <div className="ad-main">
        <ArtistTopbar
          title="My Artworks"
          menuOpen={menuOpen}
          setMenuOpen={setMenuOpen}
          searchValue={searchQuery}
          onSearchChange={(value) => {
            setSearchQuery(value);
            setSelected(null);
          }}
        />

        <main className="ad-content">
            <div className="ad-hero">
                <h1>My Artworks</h1>
                <p>Handle your artworks and grow your sales and earnings.</p>
              </div>

          {selected ? (
            <div className="ad-card">
              <button className="ad-back" onClick={() => setSelected(null)}>
                ← Back to My Artworks
              </button>

              <div className="ad-detail">
                <Picture art={selected} />
                <div>
                  <h2>{selected.title}</h2>
                  <p><b>Price:</b> ₹{selected.price}</p>
                  <p><b>Category:</b> {selected.category}</p>
                  <p><b>Medium:</b> {selected.medium || "—"}</p>
                  <p><b>Dimensions:</b> {selected.dimensions || "—"}</p>
                  <p><b>Status:</b> {selected.status || "Available"}</p>
                  <p><b>Description:</b> {selected.description || "—"}</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="ad-card">
              <div className="ad-head">
                <div>
                  <h2>My Artworks ({filteredArtworks.length})</h2>
                  <p>View your paintings and their details.</p>
                </div>
                {/* <button className="ad-btn" onClick={() => navigate("/upload-painting")}>
                  Upload New Artwork
                </button> */}
              </div>

              {filteredArtworks.length === 0 ? (
                <p>No artworks found.</p>
              ) : (
                <div className="ad-gallery">
                  {filteredArtworks.map((art, index) => (
                    <div className="ad-art" key={art.id ?? index}>
                      <Picture art={art} />
                      <h3>{art.title}</h3>
                      <p>{art.category}</p>
                      <p><b>₹{art.price}</b> · {art.status || "Available"}</p>
                      <button className="ad-btn" onClick={() => setSelected(art)}>
                        View Details
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </main>

        <footer className="ad-footer">© 2026 Kalakriti. All rights reserved.</footer>
      </div>
    </div>
  );
}

export default MyArtworks;