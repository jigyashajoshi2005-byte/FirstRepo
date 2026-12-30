import React, { useState } from "react";
import ArtistSidebar from "./ArtistSidebar";
import ArtistTopbar from "./ArtistTopbar";

function ArtistSales() {
  const [menuOpen, setMenuOpen] = useState(false);

  const user = JSON.parse(localStorage.getItem("currentUser"));
  const orders = JSON.parse(localStorage.getItem("orders")) || [];

  // only this artist's paid orders
  const sales = orders.filter(
    (o) => user?.email && o.artistEmail === user.email && o.payment === "Paid"
  );
  const earnings = sales.reduce((sum, o) => sum + Number(o.amount), 0);

  return (
    <div className="ad-layout">
      <ArtistSidebar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <div className="ad-main">
        <ArtistTopbar title="Sales & Earnings" menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

        <main className="ad-content">
          <div className="ad-hero">
            <h1>Sales &amp; Earnings</h1>
            <p>Track your artwork sales and earnings.</p>
          </div>

          <div className="ad-stats">
            <div className="ad-card">
              <p>Paintings Sold</p>
              <h2>{sales.length}</h2>
            </div>
            <div className="ad-card">
              <p>Total Earnings</p>
              <h2>₹{earnings}</h2>
            </div>
          </div>

          <div className="ad-card ad-table-wrap">
            <table className="ad-table">
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Artwork</th>
                  <th>Buyer</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                {sales.length === 0 ? (
                  <tr>
                    <td colSpan="4">No sales yet.</td>
                  </tr>
                ) : (
                  sales.map((o) => (
                    <tr key={o.id}>
                      <td>{o.id}</td>
                      <td>{o.artwork}</td>
                      <td>{o.buyer}</td>
                      <td>₹{o.amount}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </main>

        <footer className="ad-footer">© 2026 Kalakriti. All rights reserved.</footer>
      </div>
    </div>
  );
}

export default ArtistSales;