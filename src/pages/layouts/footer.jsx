import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon';
import { BOOK_URL } from '../../config';
import logo from '../../assets/logo-192.webp';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="ft-grid">
        <div className="ft-brand">
          <img src={logo} width="72" height="72" alt="" loading="lazy" />
          <h3>Max Pet Care Madurai</h3>
          <p>Safe, cage-free home boarding where pets are cared for like our own.</p>
        </div>

        <div>
          <h4>Explore</h4>
          <ul>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/aboutus">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><a href={BOOK_URL}>Book Now</a></li>
          </ul>
        </div>

        <div>
          <h4>Contact</h4>
          <ul className="ft-contact">
            <li><Icon name="phone" /><a href="tel:+919952731063">+91 99527 31063</a></li>
            <li><Icon name="whatsapp" /><a href="https://wa.me/9952731063" target="_blank" rel="noreferrer">Message us on WhatsApp</a></li>
            <li><Icon name="envelope" /><a href="mailto:maxpetcare2015@gmail.com">maxpetcare2015@gmail.com</a></li>
            <li><Icon name="location-dot" /><span>Plot No 38, LVB Nagar, Anbu Nagar Extn, Kadachanenthal, Madurai 625107</span></li>
            <li><Icon name="clock" /><span>Monday – Sunday, 8am to 7pm</span></li>
          </ul>
        </div>
      </div>
      <p className="ft-bottom">© {new Date().getFullYear()} Max Pet Care. All rights reserved.</p>
    </footer>
  );
}
