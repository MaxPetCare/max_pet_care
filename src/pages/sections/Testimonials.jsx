import React from 'react';
import Carousel from '../../components/Carousel';
import Stars from '../../components/Stars';
import Icon from '../../components/Icon';
import '../css/reviews.css';

/* Testimonials supplied by the owner (words and names exactly as given). */
const testimonials = [
  { text: 'They shared regular photos and videos, and my dog was very comfortable. Completely stress-free experience.', name: 'Sundar S' },
  { text: 'Very caring and responsible. They treat pets like their own and provide a clean, safe environment.', name: 'Sarannya V' },
  { text: 'My dog stayed happily without any stress. It truly feels like a home, not a boarding place.', name: 'Shashank R' },
  { text: 'Excellent care and regular updates. My pet was comfortable and well looked after.', name: 'Venkatesh V' },
  { text: 'Cage-free environment and genuine care. You can leave your pet here without any worries.', name: 'Sujatha G' },
];

export default function Testimonials() {
  return (
    <section className="tm-section" aria-labelledby="tm-title">
      <div className="rv-wrap">
        <h2 id="tm-title" className="rv-title">What Pet Parents Say</h2>
        <p className="rv-sub">Kind words from the families we have cared for.</p>

        <Carousel label="Testimonials from pet parents" className="tm-carousel">
          {testimonials.map((t) => (
            <figure className="tm-card" key={t.name}>
              <Icon name="paw" className="tm-paw" />
              <Stars value={5} label="5 out of 5 stars" />
              <blockquote>“{t.text}”</blockquote>
              <figcaption>
                <span className="tm-avatar" aria-hidden="true">{t.name.charAt(0)}</span>
                <span>{t.name}</span>
              </figcaption>
            </figure>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
