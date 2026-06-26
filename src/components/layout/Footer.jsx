import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Coffee, Mail, MapPin, Phone, Send } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="container footer-content">
        <div className="footer-section footer-about">
          <div className="footer-brand">
            <img src="/logo.jpeg" alt="DRIP Cafe" />
            <div>
              <h3>DRIP Cafe</h3>
              <span>Premium beverages, table ordering, live tokens</span>
            </div>
          </div>
          <p>
            A polished cafe ordering system for coffee, iced beverages, desserts, and quick bites.
            Browse, order from your table, and track your token in real time.
          </p>
          <div className="footer-socials">
            <a href="#" aria-label="Daily cafe updates"><Coffee size={18} /> Daily Drips</a>
            <a href="#" aria-label="Send message"><Send size={18} /> Message</a>
          </div>
        </div>

        <div className="footer-section">
          <h3>Explore</h3>
          <Link to="/">Home</Link>
          <Link to="/menu">Menu</Link>
          <Link to="/our-story">Our Story</Link>
          <Link to="/track">Track Order</Link>
        </div>

        <div className="footer-section">
          <h3>Learn</h3>
          <Link to="/beans">Bean Types</Link>
          <Link to="/health">Health Benefits</Link>
          <a href="/DRIP-MENU.pdf" target="_blank" rel="noreferrer">Menu PDF</a>
          <Link to="/cart">Cart</Link>
        </div>

        <div className="footer-section footer-contact">
          <h3>Contact</h3>
          <p><Phone size={17} /> +91 7038011159</p>
          <p><Mail size={17} /> Pratha@dripcafe.com</p>
          <p><MapPin size={17} /> Karishma Society, Kothrud</p>
          <p><Clock size={17} /> Mon-Sun, 8:00 AM - 11:00 PM</p>
        </div>

        <div className="footer-section footer-order-card">
          <span className="eyebrow">Visit DRIP</span>
          <h3>Fresh pours, quiet corners, table-side ordering.</h3>
          <Link to="/menu" className="btn btn-primary">Order Now</Link>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>&copy; {new Date().getFullYear()} DRIP Cafe. All rights reserved.</span>
        <span>Made for fast cafe ordering and live token tracking.</span>
      </div>
    </footer>
  );
};

export default Footer;
