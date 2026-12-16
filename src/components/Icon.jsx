import React from 'react';
import { ICONS } from './icons-data';

/* Inline SVG icon: <Icon name="paw" /> - inherits the text colour and size (1em). */
export default function Icon({ name, className = '', title }) {
  const icon = ICONS[name];
  if (!icon) return null;
  return (
    <svg
      className={`icon ${className}`.trim()}
      viewBox={icon[0]}
      fill="currentColor"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : 'true'}
      aria-label={title}
      focusable="false"
    >
      <path d={icon[1]} />
    </svg>
  );
}
