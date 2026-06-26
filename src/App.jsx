import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import TrackOrder from './pages/TrackOrder';
import AdminDashboard from './pages/AdminDashboard';
import OurStory from './pages/OurStory';
import BeanTypes from './pages/BeanTypes';
import HealthBenefits from './pages/HealthBenefits';
import './index.css';

function App() {
  const isAdminPath = window.location.pathname.startsWith('/admin');

  return (
    <Router>
      {!isAdminPath && <Navbar />}
      <div className="page-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/track" element={<TrackOrder />} />
          <Route path="/track/:token" element={<TrackOrder />} />
          <Route path="/our-story" element={<OurStory />} />
          <Route path="/beans" element={<BeanTypes />} />
          <Route path="/health" element={<HealthBenefits />} />
          <Route path="/admin/*" element={<AdminDashboard />} />
        </Routes>
      </div>
      {!isAdminPath && <Footer />}
    </Router>
  );
}

export default App;
