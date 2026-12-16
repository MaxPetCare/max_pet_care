import React from 'react';
import { Link } from 'react-router-dom';
import './css/shared.css';
import './css/home.css';
import Header from './layouts/header';
import Footer from './layouts/footer';
import Icon from '../components/Icon';
import { BOOK_URL } from '../config';
import Testimonials from './sections/Testimonials';
import GoogleReviews from './sections/GoogleReviews';

import hero from '../assets/owner-with-dogs.webp';
import garden from '../assets/garden-labs.webp';
import g1 from '../assets/g07.webp';
import g2 from '../assets/g09.webp';
import g3 from '../assets/g05.webp';
import g4 from '../assets/g01.webp';
import g5 from '../assets/g10.webp';
import g6 from '../assets/g02.webp';

const services = [
  { icon: 'bed', title: 'Premium, Deluxe & Priority Care rooms', text: 'Comfortable stay with full care & supervision.' },
  { icon: 'snowflake', title: 'Air-conditioned options available', text: 'Keep your pets cool, relaxed, and stress-free during their stay.' },
  { icon: 'utensils', title: 'Customized feeding & walking routines', text: 'Personalized meal plans & walking routines based on your pet’s habit.' },
  { icon: 'car-side', title: 'Pickup & drop service available', text: 'Safe and convenient transportation service.' },
  { icon: 'scissors', title: 'Grooming services (on request)', text: 'Professional grooming including bathing, trimming, and hygiene care.' },
];

const why = [
  { icon: 'dog', title: 'Cage-free & leash-free environment' },
  { icon: 'house', title: 'Home-based care, not a kennel or farm' },
  { icon: 'user-group', title: 'Limited pets for maximum individual attention' },
  { icon: 'award', title: '11+ years experience handling 500+ dogs' },
  { icon: 'whatsapp', title: 'Daily photo & video updates via WhatsApp' },
  { icon: 'heart', title: 'Special care for puppies and senior dogs' },
];

const moments = [
  { src: g1, alt: 'A dog dressed as a superhero at Max Pet Care', w: 600, h: 900, cls: 'tall' },
  { src: g2, alt: 'A Dalmatian resting on the steps', w: 600, h: 900 },
  { src: g3, alt: 'A happy dog smiling at the camera', w: 600, h: 900, cls: 'tall' },
  { src: g4, alt: 'A golden Labrador puppy chewing a toy', w: 720, h: 889 },
  { src: g5, alt: 'A chocolate Labrador sitting close to its owner', w: 600, h: 900 },
  { src: g6, alt: 'A golden retriever standing up to give a high five', w: 675, h: 900 },
];

const scrollToServices = (e) => {
  e.preventDefault();
  const el = document.getElementById('services');
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

const Home = () => (
  <div className="home">
    <Header />

    {/* HERO */}
    <section className="hm-hero">
      <div className="hm-wrap hm-hero-grid">
        <div className="hm-hero-text">
          <h1 className="hm-rise" style={{ '--d': '0s' }}>
            Safe, cage-free home boarding for your pets.
            <Icon name="paw" className="hm-paw" />
          </h1>
          <p className="hm-lead hm-rise" style={{ '--d': '.12s' }}>
            Give your pet a comfortable, stress-free stay in a home-based environment while you are away.
          </p>
          <div className="hm-actions hm-rise" style={{ '--d': '.24s' }}>
            <a href={BOOK_URL} className="btn primary">Book Now</a>
            <a href="#services" onClick={scrollToServices} className="btn ghost">Explore services</a>
          </div>
          <ul className="hm-checks hm-rise" style={{ '--d': '.36s' }}>
            <li><Icon name="check" /> Cage-free &amp; leash-free</li>
            <li><Icon name="check" /> Daily photo &amp; video updates</li>
            <li><Icon name="check" /> Limited pets, more attention</li>
          </ul>
        </div>

        <div className="hm-hero-art hm-rise" style={{ '--d': '.18s' }}>
          <div className="hm-blob" aria-hidden="true"></div>
          <img
            className="hm-photo"
            src={hero}
            width="900"
            height="1350"
            fetchpriority="high"
            alt="The owner of Max Pet Care sitting with a golden Labrador and a small white dog"
          />
          <div className="hm-badge">
            <strong>11+ years</strong>
            <span>caring for dogs in Madurai</span>
          </div>
        </div>
      </div>
    </section>

    {/* TRUST STRIP */}
    <section className="hm-trust">
      <div className="hm-wrap hm-trust-grid">
        <div>
          <h2>Trusted by pet parents</h2>
          <p>
            We have cared for 500+ dogs across 30+ breeds with a focus on safety, comfort, and individual attention.
          </p>
        </div>
        <ul className="hm-stats">
          <li><strong>11+</strong><span>years</span></li>
          <li><strong>500+</strong><span>dogs cared for</span></li>
          <li><strong>30+</strong><span>breeds</span></li>
        </ul>
      </div>
    </section>

    {/* SERVICES */}
    <section className="hm-section" id="services">
      <div className="hm-wrap">
        <h2 className="hm-title">Our Services</h2>
        <p className="hm-sub">Everything your pet needs for a calm, happy stay.</p>
        <div className="hm-services">
          {services.map((s) => (
            <article className="hm-service" key={s.title}>
              <span className="hm-ico"><Icon name={s.icon} /></span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
        <p className="hm-more"><Link to="/services">See all services and policies</Link></p>
      </div>
    </section>

    {/* COMFORT */}
    <section className="hm-comfort">
      <div className="hm-wrap hm-comfort-grid">
        <img
          className="hm-comfort-photo"
          src={garden}
          width="760"
          height="1140"
          loading="lazy"
          decoding="async"
          alt="The owner sitting between a chocolate and a golden Labrador in a garden"
        />
        <div>
          <h2>A stay your pet will feel comfortable in</h2>
          <p>At Max Pet Care Madurai, we focus on making pets feel at home.</p>
          <p>
            With indoor and outdoor play areas, regular supervision, and a calm environment, your pet stays active,
            relaxed, and well cared for.
          </p>
        </div>
      </div>
    </section>

    {/* WHY */}
    <section className="hm-section hm-why">
      <div className="hm-wrap">
        <h2 className="hm-title">Why Choose Us?</h2>
        <ul className="hm-why-grid">
          {why.map((w) => (
            <li key={w.title}>
              <span className="hm-ico dark"><Icon name={w.icon} /></span>
              <h3>{w.title}</h3>
            </li>
          ))}
        </ul>
      </div>
    </section>

    {/* HAPPY MOMENTS */}
    <section className="hm-section hm-moments">
      <div className="hm-wrap">
        <h2 className="hm-title">Happy Moments <Icon name="paw" className="hm-paw" /></h2>
        <div className="hm-grid">
          {moments.map((m) => (
            <img
              key={m.src}
              className={m.cls || ''}
              src={m.src}
              width={m.w}
              height={m.h}
              loading="lazy"
              decoding="async"
              alt={m.alt}
            />
          ))}
        </div>
        <p className="hm-more"><Link to="/gallery">See the full gallery</Link></p>
      </div>
    </section>

    {/* TESTIMONIALS + GOOGLE REVIEWS */}
    <Testimonials />
    <GoogleReviews />

    {/* CALL TO ACTION */}
    <section className="cta">
      <h2>
        Book Your Pet's Stay Today
        <Icon name="dog" />
      </h2>
      <h3>Planning a trip? Leave your pet with someone you can trust.</h3>
      <div className="cta-buttons">
        <a href={BOOK_URL} className="btn secondary">
          <Icon name="paw" /> Book Now
        </a>
        <a href="tel:9952731063" className="btn secondary">
          <Icon name="phone" /> Call Us
        </a>
        <a href="https://wa.me/9952731063" target="_blank" rel="noopener noreferrer" className="btn secondary">
          <Icon name="whatsapp" /> Message Us
        </a>
      </div>
    </section>

    <Footer />
  </div>
);

export default Home;
