import React, { useEffect, useRef, useState } from 'react';
import Carousel from '../../components/Carousel';
import Stars from '../../components/Stars';
import Icon from '../../components/Icon';
import { GOOGLE_REVIEWS_API, GOOGLE_READ_REVIEWS_URL, GOOGLE_WRITE_REVIEW_URL } from '../../config';
import '../css/reviews.css';

/* Only https links are ever used. */
const safeUrl = (u) => {
  try {
    const x = new URL(u);
    return x.protocol === 'https:' ? x.href : '';
  } catch (e) {
    return '';
  }
};

function Avatar({ photo, name }) {
  const [failed, setFailed] = useState(false);
  const src = safeUrl(photo);
  const initial = (name || '?').trim().charAt(0).toUpperCase() || '?';
  if (!src || failed) return <span className="gr-avatar" aria-hidden="true">{initial}</span>;
  return (
    <img
      className="gr-avatar"
      src={src}
      alt=""
      width="44"
      height="44"
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  );
}

function ReviewCard({ r, mapsUrl }) {
  const [open, setOpen] = useState(false);
  const text = (r.text || '').trim();
  const long = text.length > 230;
  const rating = Number(r.rating) || 0;
  const authorUrl = safeUrl(r.authorUrl);
  const reviewUrl = safeUrl(r.url) || safeUrl(mapsUrl);
  const name = r.author || 'Google user';

  return (
    <article className="gr-card">
      <header>
        <Avatar photo={r.photo} name={name} />
        <div className="gr-who">
          {authorUrl ? (
            <a href={authorUrl} target="_blank" rel="noopener noreferrer" className="gr-name">{name}</a>
          ) : (
            <span className="gr-name">{name}</span>
          )}
          {r.when ? <span className="gr-when">{r.when}</span> : null}
        </div>
      </header>

      {rating > 0 ? <Stars value={rating} /> : null}

      {text ? (
        <>
          <p className={`gr-text ${open ? 'open' : ''}`}>{text}</p>
          {long ? (
            <button type="button" className="gr-more" onClick={() => setOpen(!open)} aria-expanded={open}>
              {open ? 'Show less' : 'Read more'}
            </button>
          ) : null}
        </>
      ) : (
        <p className="gr-text gr-empty">Rated {rating || 'this place'} on Google (no written review).</p>
      )}

      {reviewUrl ? (
        <a className="gr-link" href={reviewUrl} target="_blank" rel="noopener noreferrer">
          {safeUrl(r.url) ? 'View on Google' : 'View on Google Maps'} <span aria-hidden="true">↗</span>
        </a>
      ) : null}
    </article>
  );
}

/* Reviews come ONLY from Google (via the secure reviews proxy). Nothing is invented or stored in this website.
   If the proxy is not set up or cannot be reached, the section simply stays hidden. */
export default function GoogleReviews() {
  const ref = useRef(null);
  const [state, setState] = useState({ status: GOOGLE_REVIEWS_API ? 'loading' : 'off', data: null });

  useEffect(() => {
    if (!GOOGLE_REVIEWS_API) return undefined;
    let cancelled = false;
    const load = () => {
      fetch(GOOGLE_REVIEWS_API)
        .then((res) => res.json())
        .then((d) => {
          if (cancelled) return;
          setState(d && d.ok ? { status: 'ok', data: d } : { status: 'error', data: null });
        })
        .catch(() => {
          if (!cancelled) setState({ status: 'error', data: null });
        });
    };
    // fetch only when the section is about to be seen (keeps the first page load light)
    if ('IntersectionObserver' in window && ref.current) {
      const io = new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting) {
            io.disconnect();
            load();
          }
        },
        { rootMargin: '500px' }
      );
      io.observe(ref.current);
      return () => {
        cancelled = true;
        io.disconnect();
      };
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const readUrl = safeUrl(GOOGLE_READ_REVIEWS_URL) || safeUrl(state.data && state.data.mapsUrl);
  const writeUrl = safeUrl(GOOGLE_WRITE_REVIEW_URL);

  if (state.status === 'off') return null;
  if (state.status === 'error' && !readUrl && !writeUrl) return null;

  const d = state.data;
  const reviews = (d && Array.isArray(d.reviews) ? d.reviews : []).filter((r) => r && (r.text || r.rating));
  const rating = d && Number(d.rating) > 0 ? Number(d.rating) : null;
  const count = d && Number(d.count) > 0 ? Number(d.count) : null;

  return (
    <section className="gr-section" aria-labelledby="gr-title" ref={ref} aria-busy={state.status === 'loading'}>
      <div className="rv-wrap">
        <h2 id="gr-title" className="rv-title">Google Reviews</h2>
        <p className="rv-sub">
          {state.status === 'ok' || state.status === 'loading'
            ? 'What pet parents are saying about us on Google.'
            : 'We would love to hear about your experience.'}
        </p>

        {state.status === 'loading' && (
          <div className="gr-skel" aria-hidden="true">
            <span /><span /><span />
          </div>
        )}

        {state.status === 'ok' && (
          <>
            {rating ? (
              <div className="gr-summary">
                <strong className="gr-score">{rating.toFixed(1)}</strong>
                <div>
                  <Stars value={rating} label={`Rated ${rating.toFixed(1)} out of 5 on Google`} />
                  <p>
                    {count ? `Based on ${count.toLocaleString('en-IN')} Google reviews` : 'Google rating'}
                  </p>
                </div>
              </div>
            ) : null}

            {reviews.length > 0 ? (
              <>
                <Carousel label="Google reviews" className="gr-carousel">
                  {reviews.map((r, i) => (
                    <ReviewCard key={`${r.author}-${i}`} r={r} mapsUrl={d.mapsUrl} />
                  ))}
                </Carousel>
                <p className="gr-note">
                  Showing {reviews.length} review{reviews.length > 1 ? 's' : ''} chosen and ordered by Google
                  (most relevant first). Google shares a limited number of reviews with websites
                  {count ? `, so open Google to read all ${count.toLocaleString('en-IN')}` : ''}.
                </p>
              </>
            ) : null}
          </>
        )}

        <div className="gr-actions">
          {readUrl ? (
            <a className="btn primary" href={readUrl} target="_blank" rel="noopener noreferrer">
              Read All Google Reviews <Icon name="arrow-right" />
            </a>
          ) : null}
          {writeUrl ? (
            <a className="btn ghost" href={writeUrl} target="_blank" rel="noopener noreferrer">
              Write a Google Review <Icon name="arrow-right" />
            </a>
          ) : null}
        </div>

        <p className="gr-attr">Reviews and ratings from <span>Google Maps</span>, shown as written by each reviewer.</p>
      </div>
    </section>
  );
}
