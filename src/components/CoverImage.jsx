import { useState } from 'react'

// Shows a real screenshot when the file exists, and the built-in illustrative preview when it does not,
// so a card or hero never shows a broken image.
export default function CoverImage({ src, alt = '', fallback, className = '' }) {
  const [failed, setFailed] = useState(false)
  if (!src || failed) return fallback
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={`h-full w-full object-cover object-top ${className}`}
    />
  )
}
