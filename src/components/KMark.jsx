<<<<<<< HEAD
// Klivra monogram: the original geometric K, now set on a lime tile (the sparkle is retired).
export default function KMark({ size = 32, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" role="img" aria-label="Klivra Studio" className={className}>
      <rect width="32" height="32" rx="6" fill="#D5F25C" />
      <polygon points="9,7 13,7 13,25 9,25" fill="#101613" />
      <polygon points="13,16 21,7 26,7 15.5,18.5" fill="#101613" />
      <polygon points="14.5,17 18,15 26,25 21,25" fill="#101613" />
=======
// Klivra monogram: a geometric K on a forest tile with a lime stroke.
export default function KMark({ size = 32, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" role="img" aria-label="Klivra Studio" className={className}>
      <rect width="32" height="32" rx="8" style={{ fill: 'var(--color-pine, #0E2B22)' }} />
      <polygon points="9,7 13,7 13,25 9,25" style={{ fill: 'var(--color-lime, #D5F25C)' }} />
      <polygon points="13,16 21,7 26,7 15.5,18.5" style={{ fill: 'var(--color-lime, #D5F25C)' }} />
      <polygon points="14.5,17 18,15 26,25 21,25" style={{ fill: 'var(--color-lime, #D5F25C)' }} />
>>>>>>> 4901a0e (Initial commit)
    </svg>
  )
}
