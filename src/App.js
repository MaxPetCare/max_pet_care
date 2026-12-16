import React, { Suspense, lazy, useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import './fonts.css';
import './theme.css';

/* Each page is loaded only when it is opened, so the first visit downloads less. */
const Home = lazy(() => import('./pages/home'));
const Services = lazy(() => import('./pages/services'));
const About = lazy(() => import('./pages/aboutus'));
const Gallery = lazy(() => import('./pages/gallery'));
const Contact = lazy(() => import('./pages/contact'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <Suspense fallback={<div className="page-loading" aria-busy="true" />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/aboutus" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Suspense>
    </HashRouter>
  );
}
