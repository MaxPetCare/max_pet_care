import React from 'react';
import Icon from './Icon';

/* Shows a rating (e.g. 5 or 4.9) as five stars; partial ratings are filled proportionally. */
export default function Stars({ value = 5, label }) {
  const pct = Math.max(0, Math.min(100, (Number(value) / 5) * 100));
  return (
    <span className="stars" role="img" aria-label={label || `${value} out of 5 stars`}>
      <span className="stars-row stars-bg" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => <Icon key={i} name="star" />)}
      </span>
      <span className="stars-row stars-fg" style={{ width: `${pct}%` }} aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => <Icon key={i} name="star" />)}
      </span>
    </span>
  );
}
