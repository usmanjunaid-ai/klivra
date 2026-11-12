import { Fragment } from 'react'

// Endless horizontal ticker. Pauses on hover; stands still for people who prefer reduced motion.
export default function Marquee({ items, duration = 38, reverse = false, className = '', itemClassName = '', separator = '✦' }) {
  const row = (hidden) => (
    <ul className="marquee-row" aria-hidden={hidden || undefined}>
      {items.map((t, i) => (
        <Fragment key={`${t}-${i}`}>
          <li className={itemClassName}>{t}</li>
          <li className="marquee-sep" aria-hidden="true">{separator}</li>
        </Fragment>
      ))}
    </ul>
  )
  return (
    <div className={`marquee ${className}`}>
      <div className="marquee-track" style={{ '--dur': `${duration}s`, animationDirection: reverse ? 'reverse' : 'normal' }}>
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}
