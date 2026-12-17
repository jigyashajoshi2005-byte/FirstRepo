import './App.css';
import { Routes, Route } from "react-router-dom";
import Home from './pages/Home';
import Paintings from './pages/Paintings';
import ArtworkDetails from './pages/ArtworkDetails';
import Artists from './pages/Artists';
import ArtistProfile from './pages/ArtistProfile';
import SellPaintings from './pages/SellPaintings';
import ArtistCheckout from './pages/ArtistCheckout';
import UploadPainting from './pages/UploadPainting';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Register from './pages/Register';
import OurTeam from './pages/OurTeam';
import MyCart from './pages/MyCart';

import AdminDashboard from './pages/Admin/AdminDashboard';


function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/paintings" element={<Paintings />} />
      <Route path="/artwork/:id" element={<ArtworkDetails />} />
      <Route path="/artist" element={<Artists />} />
      <Route path="/artist/:name" element={<ArtistProfile />} />
      <Route path="/sell-paintings" element={<SellPaintings />} />
      <Route path="/artist-checkout" element={<ArtistCheckout />} />
      <Route path="/upload-painting" element={<UploadPainting />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/our-team" element={<OurTeam />} />
      <Route path="/mycart" element={<MyCart />} />


       {/* ADMIN */}
      <Route path="/admin" element={<AdminDashboard />} />
    </Routes>
  );
}

export default App;