import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, ShoppingCart, X } from 'lucide-react';
import useCartStore from '../../store/useCartStore';

const links = [
  ['/', 'Home'],
  ['/menu', 'Menu'],
  ['/our-story', 'Our Story'],
  ['/beans', 'Bean Types'],
  ['/health', 'Health Benefits'],
  ['/track', 'Track Order'],
];

const Navbar = () => {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const items = useCartStore((state) => state.items);
  const cartCount = items.reduce((total, item) => total + Number(item.quantity || 1), 0);

  return (
    <nav className="navbar">
      <div className="container nav-content">
        <Link to="/" className="logo" onClick={() => setOpen(false)}>
          <img src="/logo.jpeg" alt="DRIP Cafe" title="DRIP Cafe" />
          <span>DRIP</span>
        </Link>

        <button className="nav-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>

        <ul className={`nav-links ${open ? 'open' : ''}`}>
          {links.map(([to, label]) => (
            <li key={to}>
              <Link to={to} onClick={() => setOpen(false)} className={pathname === to ? 'active' : ''}>
                {label}
              </Link>
            </li>
          ))}
          <li>
            <Link to="/cart" onClick={() => setOpen(false)} className={`cart-link ${pathname === '/cart' ? 'active' : ''}`}>
              <ShoppingCart size={20} />
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
