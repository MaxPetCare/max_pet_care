import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import Icon from '../../components/Icon';
import { BOOK_URL } from '../../config';
import logo from '../../assets/logo.webp';
import '../css/style.css';

const links = [
  ['/', 'Home'],
  ['/services', 'Services'],
  ['/gallery', 'Gallery'],
  ['/aboutus', 'About Us'],
  ['/contact', 'Contact'],
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const close = () => setMenuOpen(false);

  return (
    <>
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo-container" onClick={close}>
          <img src={logo} width="46" height="46" alt="Max Pet Care logo" className="logo-img" />
          <span className="logo-text">Max Pet Care</span>
        </Link>

        <nav className={`nav ${menuOpen ? 'open' : ''}`} aria-label="Main">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === '/'} onClick={close}>
              {label}
            </NavLink>
          ))}

          <div className="nav-actions">
            <a href={BOOK_URL} className="nav-book">
              Book Now
            </a>
            <a href="tel:+919952731063" className="nav-round call-btn" aria-label="Call us">
              <Icon name="phone" /> <span>Call</span>
            </a>
            <a
              href="https://wa.me/9952731063"
              target="_blank"
              rel="noreferrer"
              className="nav-round whatsapp-btn"
              aria-label="Message us on WhatsApp"
            >
              <Icon name="whatsapp" /> <span>WhatsApp</span>
            </a>
          </div>
        </nav>

        <button
          type="button"
          className={`hamburger ${menuOpen ? 'open' : ''}`}
          aria-label="Menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>

      {/* always-visible booking button on phones (kept outside the header so it stays fixed to the screen) */}
      <a href={BOOK_URL} className="float-book">
        <Icon name="paw" /> Book Now
      </a>
    </>
  );
};

export default Header;
