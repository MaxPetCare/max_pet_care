import React from 'react';
import './css/about.css';
import './css/shared.css';
import Header from './layouts/header';
import Footer from './layouts/footer';
import Icon from '../components/Icon';
import { BOOK_URL } from '../config';

import owner from '../assets/owner-with-dogs.webp';
import lab from '../assets/chocolate-lab.webp';

const aboutData = [
  {
    icon: 'house',
    text: 'Max Pet Care Madurai was founded with a simple goal — to create a boarding space where pets are cared for the way we would want our own pets to be treated.',
  },
  {
    icon: 'calendar-days',
    text: 'The idea begins in 2015 when we faced a personal challenge with our Labrador, Max. During an emergency, we struggled to find a safe and comfortable place for him. After visiting multiple facilities and seeing pets confined without proper care, we decided to create a better alternative.',
  },
  {
    icon: 'paw',
    text: 'Thats how Max Pet Care Madurai was born — as one of the first home-based pet boarding centers in Madurai, built on the belief that pets deserve freedom, comfort, and genuine care even when their owners are away.',
  },
  {
    icon: 'award',
    text: 'With over 11 years of experience, we have handled 500+ dogs across 30+ breeds. Our approach focuses on understanding each pet individually and providing care that suits their needs.',
  },
  {
    icon: 'dove',
    text: 'We follow a cage-free, leash-free, home-based environment where pets can move freely and feel comfortable. We maintain a limited number of pets to ensure each one receives proper attention and care.',
  },
  {
    icon: 'shield-dog',
    text: 'Pets are supervised at all times with continuous human presence and CCTV monitoring. Regular photo and video updates are shared with pet parents to keep them connected.',
  },
  {
    icon: 'heart',
    text: 'Special attention is given to puppies and senior dogs to ensure they feel safe, comfortable, and well cared for throughout their stay.',
  },
];

export default function AboutUs() {
  return (
    <div className="about-page">
      <Header />

      {/* The photo sits in a frame with the same 2:3 shape as the picture, so nothing is cropped. */}
      <section className="ab-hero">
        <div className="ab-wrap ab-hero-grid">
          <div className="ab-hero-text">
            <p className="ab-tag"><Icon name="heart" /> About us</p>
            <h1>
              Max Pet Care
              <br />
              Madurai
            </h1>
            <p className="ab-lead">Where pets are cared for like our own.</p>
          </div>

          <div className="ab-frame">
            <img
              src={owner}
              width="900"
              height="1350"
              fetchpriority="high"
              alt="The owner of Max Pet Care sitting with a golden Labrador and a small white dog"
            />
          </div>
        </div>
      </section>

      <section className="ab-who">
        <div className="ab-who-inner">
          <h2 className="ab-title">
            <Icon name="paw" /> Who We Are <Icon name="paw" />
          </h2>
          <div className="timeline">
            <div className="timeline-line"></div>
            {aboutData.map((item, index) => (
              <div className="timeline-item" key={index}>
                <div className="timeline-icon">
                  <Icon name={item.icon} />
                </div>
                <div className="timeline-content">
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ab-bottom">
        <div className="ab-wrap">
          <div className="ab-card">
            <div className="ab-card-text">
              <h3>A safe home away from home, filled with love, care and happiness.</h3>
              <a href={BOOK_URL} className="btn primary">Book Now</a>
            </div>
            <img src={lab} width="1000" height="750" loading="lazy" decoding="async" alt="A chocolate Labrador resting at Max Pet Care" />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
