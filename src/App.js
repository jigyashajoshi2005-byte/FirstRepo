
import "./App.css";
import { Routes, Route, Navigate } from "react-router-dom";

import Home from "./pages/Home";
import Paintings from "./pages/Paintings";
import ArtworkDetails from "./pages/ArtworkDetails";
import Artists from "./pages/Artists";
import ArtistProfile from "./pages/ArtistProfile";
import SellPaintings from "./pages/SellPaintings";
import ArtistCheckout from "./pages/ArtistCheckout";
import UploadPainting from "./pages/UploadPainting";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import MyCart from "./pages/MyCart";
import MyFavourites from "./pages/MyFavourites";

import About from "./pages/About";
import Contact from "./pages/Contact";
import OurTeam from "./pages/OurTeam";
import Careers from "./pages/Careers";
import StoryLtd from "./pages/StoryLtd";
import Webinars from "./pages/Webinar";
import Blog from "./pages/Blog";
import News from "./pages/News";
import HowToBuy from "./pages/HowToBuy";
import HowToSell from "./pages/HowToSell";
import ArtGuide from "./pages/ArtGuide";
import ArtDirectory from "./pages/ArtDirectory";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import RefundPolicy from "./pages/RefundPolicy";
import TermsConditions from "./pages/TermsConditions";
import AuthenticityGuarantee from "./pages/AuthenticityGuarantee";
import Disclaimer from "./pages/Disclaimer";

import AdminDashboard from "./pages/Admin/AdminDashboard";
import ArtistApproval from "./pages/Admin/ArtistApproval";
import CategoriesPage from "./pages/Admin/CategoriesPage";
import OrdersPage from "./pages/Admin/OrdersPage";
import TransactionsPage from "./pages/Admin/TransactionsPage";
import AllUsersPage from "./pages/Admin/AllUsersPage";
import FeedbackPage from "./pages/Admin/FeedbackPage";

import ArtistDashboard from './pages/Artist/ArtistDashboard';
import MyArtworks from "./pages/Artist/MyArtworks";
import ArtistOrders from "./pages/Artist/ArtistOrders";
import ArtistSales from "./pages/Artist/ArtistSales";
import ArtistMyProfile from "./pages/Artist/ArtistMyProfile";

import BuyerDashboard from './pages/Buyer/BuyerDashboard';
import MyOrders from "./pages/Buyer/MyOrders";
import BuyerProfile from "./pages/Buyer/BuyerProfile";


function AdminRoute() {
  const role = sessionStorage.getItem("kalakritiRole");

  return role === "admin"
    ? <AdminDashboard />
    : <Navigate to="/login" replace />;
}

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

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      <Route path="/mycart" element={<MyCart />} />
      <Route path="/myfav" element={<MyFavourites />} />

      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/our-team" element={<OurTeam />} />
      <Route path="/careers" element={<Careers />} />
      <Route path="/story" element={<StoryLtd />} />
      <Route path="/webinar" element={<Webinars />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/news" element={<News />} />
      <Route path="/how-to-buy" element={<HowToBuy />} />
      <Route path="/how-to-sell" element={<HowToSell />} />
      <Route path="/art-guide" element={<ArtGuide />} />
      <Route path="/art-directory" element={<ArtDirectory />} />
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      <Route path="/refund-policy" element={<RefundPolicy />} />
      <Route path="/terms-conditions" element={<TermsConditions />} />
      <Route path="/authenticity-guarantee" element={<AuthenticityGuarantee />} />
      <Route path="/disclaimer" element={<Disclaimer />} />

    {/* Admin */}
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/artist-approval" element={<ArtistApproval />} />
      <Route path="/admin/categories" element={<CategoriesPage/>}/>
      <Route path="/admin/orders" element={<OrdersPage/>}/>
      <Route path="/admin/transactions" element={<TransactionsPage/>}/>
      <Route path="/admin/users" element={<AllUsersPage/>}/>
      <Route path="/admin/feedback" element={<FeedbackPage/>}/>

    {/* Artist */}
      <Route path="/artist-dashboard" element={<ArtistDashboard />} />
      <Route path="/myartworks" element={<MyArtworks />} />
      <Route path="/artistorders" element={<ArtistOrders />} />
      <Route path="/artistsales" element={<ArtistSales/>} />
      <Route path="/artistprofile" element={<ArtistMyProfile/>} />
    
    {/* Buyer */}
      <Route path="/buyer-dashboard" element={<BuyerDashboard />} />
      <Route path="/myorders" element={<MyOrders />} />
      <Route path="/buyer/profile" element={<BuyerProfile/>}/>
    </Routes>
  );
}

export default App;
