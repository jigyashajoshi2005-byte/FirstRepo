
import React, { useState } from "react";
import BuyerSidebar from "./BuyerSidebar";
import BuyerTopbar from "./BuyerTopbar";

function MyOrders() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="buyer-layout orders-theme">

      <BuyerSidebar
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />

      <main className="buyer-main">

        <BuyerTopbar
          pageTitle="My Orders"
          menuOpen={menuOpen}
          setMenuOpen={setMenuOpen}
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
        />

        <section className="buyer-content my-orders-content">

         <div className="bd-hero">
            <h1>My Orders</h1>
            <p>Track your purchases and view order details.</p>
          </div>
          
          <div className="my-orders-panel">

            <div className="buyer-table-wrap">
              <table className="buyer-table my-orders-table">

                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Artwork Name</th>
                    <th>Artist</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  <tr>
                    <td colSpan="6" className="my-orders-empty">
                      <h3>No Orders Yet</h3>
                      <p>
                        Your purchased artworks will appear here.
                      </p>
                    </td>
                  </tr>
                </tbody>

              </table>
            </div>

          </div>

        </section>

        <footer className="buyer-footer">
          © 2026 Kalakriti. All rights reserved.
        </footer>

      </main>
    </div>
  );
}

export default MyOrders;
