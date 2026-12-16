import React from 'react';
import './css/gallery.css';
import Header from './layouts/header';
import Footer from './layouts/footer';
import Icon from '../components/Icon';

import g01 from '../assets/g01.webp';
import g02 from '../assets/g02.webp';
import g03 from '../assets/g03.webp';
import g04 from '../assets/g04.webp';
import g05 from '../assets/g05.webp';
import g06 from '../assets/g06.webp';
import g07 from '../assets/g07.webp';
import g08 from '../assets/g08.webp';
import g09 from '../assets/g09.webp';
import g10 from '../assets/g10.webp';
import g11 from '../assets/g11.webp';
import g12 from '../assets/g12.webp';
import g13 from '../assets/g13.webp';
import g14 from '../assets/g14.webp';
import dogVideo from '../assets/happy-moments.mp4';
import poster from '../assets/happy-moments-poster.webp';

/* [image, width, height] - all pictures are small WebP files; only the first few load immediately. */
const images = [
  [g01, 720, 889],
  [g02, 675, 900],
  [g03, 450, 900],
  [g04, 600, 900],
  [g05, 600, 900],
  [g06, 720, 405],
  [g07, 600, 900],
  [g08, 600, 900],
  [g09, 600, 900],
  [g10, 600, 900],
  [g11, 720, 540],
  [g12, 720, 406],
  [g13, 720, 540],
  [g14, 450, 900],
];

export default function Gallery() {
  return (
    <div>
      <Header />

      <div className="gallery-containeri">
        <h1 className="title">
          <Icon name="paw" className="icon" />
          Our Happy Dogs Gallery
        </h1>

        <p className="subtitle">Moments of love, play & care at our dog hostel</p>

        <div className="gallery-gridi">
          {images.map(([img, w, h], index) => (
            <div className="gallery-cardi" key={index}>
              <img
                src={img}
                width={w}
                height={h}
                alt={`Dog at Max Pet Care ${index + 1}`}
                loading={index < 4 ? 'eager' : 'lazy'}
                decoding="async"
              />
            </div>
          ))}
        </div>

        <div className="video-section">
          <video controls preload="none" poster={poster} playsInline>
            <source src={dogVideo} type="video/mp4" />
          </video>
        </div>
      </div>

      <Footer />
    </div>
  );
}
