import React, { useCallback, useEffect, useRef, useState } from 'react';
import Icon from './Icon';

/* A swipeable carousel (native scroll-snap) that also moves by itself.
   - Auto-advances every `interval` ms, loops back to the start at the end.
   - Pauses while the mouse is over it, while something inside has focus, while the tab is hidden
     or when it is off-screen. Does not auto-move for people who prefer reduced motion.
   - Works with 1, 2 or 3 cards per view (set in CSS), arrows, dots and touch swipe. */
export default function Carousel({ label, children, interval = 6500, className = '' }) {
  const trackRef = useRef(null);
  const wrapRef = useRef(null);
  const state = useRef({ page: 0, pages: 1, paused: false, visible: true });
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);

  const reduce =
    typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const measure = useCallback(() => {
    const el = trackRef.current;
    if (!el || !el.clientWidth) return;
    const p = Math.max(1, Math.ceil(el.scrollWidth / el.clientWidth - 0.05));
    const cur = Math.min(p - 1, Math.round(el.scrollLeft / el.clientWidth));
    state.current.pages = p;
    state.current.page = cur;
    setPages(p);
    setPage(cur);
  }, []);

  const goTo = useCallback(
    (i) => {
      const el = trackRef.current;
      if (!el) return;
      const target = Math.max(0, Math.min(state.current.pages - 1, i));
      el.scrollTo({ left: target * el.clientWidth, behavior: reduce ? 'auto' : 'smooth' });
    },
    [reduce]
  );

  useEffect(() => {
    measure();
    const el = trackRef.current;
    if (!el) return undefined;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(measure);
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measure);
    return () => {
      el.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measure);
      cancelAnimationFrame(raf);
    };
  }, [measure, children]);

  // is it on screen?
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(([e]) => { state.current.visible = e.isIntersecting; }, { threshold: 0.2 });
    io.observe(wrap);
    return () => io.disconnect();
  }, []);

  // automatic movement
  useEffect(() => {
    if (reduce || pages < 2) return undefined;
    const id = setInterval(() => {
      const s = state.current;
      if (s.paused || !s.visible || document.hidden) return;
      goTo(s.page + 1 >= s.pages ? 0 : s.page + 1);
    }, interval);
    return () => clearInterval(id);
  }, [pages, interval, reduce, goTo]);

  const pause = (v) => () => { state.current.paused = v; };

  return (
    <div
      className={`carousel ${className}`.trim()}
      ref={wrapRef}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={pause(true)}
      onMouseLeave={pause(false)}
      onFocus={pause(true)}
      onBlur={pause(false)}
      onTouchStart={pause(true)}
      onTouchEnd={() => setTimeout(pause(false), 4000)}
    >
      <div className="carousel-track" ref={trackRef} tabIndex={0}>
        {children}
      </div>

      {pages > 1 && (
        <>
          <button type="button" className="car-arrow prev" aria-label="Previous" onClick={() => goTo(page === 0 ? pages - 1 : page - 1)}>
            <Icon name="arrow-right" />
          </button>
          <button type="button" className="car-arrow next" aria-label="Next" onClick={() => goTo(page + 1 >= pages ? 0 : page + 1)}>
            <Icon name="arrow-right" />
          </button>
          <div className="car-dots">
            {Array.from({ length: pages }).map((_, i) => (
              <button
                type="button"
                key={i}
                className={i === page ? 'on' : ''}
                aria-label={`Go to slide ${i + 1} of ${pages}`}
                aria-current={i === page ? 'true' : undefined}
                onClick={() => goTo(i)}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
