import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import Reveal from './Reveal.jsx'

// Walkthrough video plus screenshots of the system running. Any file that is missing is hidden,
// and the whole block disappears if nothing loads, so it is safe before the media is uploaded.
export default function ProofMedia({ video, media = [], section = (c) => c }) {
  const [videoFailed, setVideoFailed] = useState(false)
  const [failed, setFailed] = useState(() => new Set())
  const [open, setOpen] = useState(null)

  const items = media.map((m, i) => ({ ...m, i })).filter((m) => !failed.has(m.i))
  const showVideo = Boolean(video) && !videoFailed

  useEffect(() => {
    if (open === null) return
    const onKey = (e) => e.key === 'Escape' && setOpen(null)
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open])

  if (!showVideo && items.length === 0) return null

  const active = open !== null ? media[open] : null

  return section(
    <div>
      {showVideo && (
        <Reveal as="figure" className="frame bg-paper-light">
          <video
            src={video}
            controls
            preload="metadata"
            playsInline
            onError={() => setVideoFailed(true)}
            className="aspect-video w-full bg-ink object-contain"
          />
          <figcaption className="label border border-line px-4 py-3 text-mute">Full walkthrough</figcaption>
        </Reveal>
      )}

      {items.length > 0 && (
        <div className={`grid gap-6 md:grid-cols-2 ${showVideo ? 'mt-8' : ''}`}>
          {items.map((m, n) => (
            <Reveal as="figure" key={m.src} delay={(n % 2) * 90} variant="scale" className={n === 0 ? 'md:col-span-2' : ''}>
              <button
                type="button"
                onClick={() => setOpen(m.i)}
                className="frame group block w-full cursor-zoom-in bg-white text-left"
                aria-label={`Enlarge: ${m.caption || 'screenshot'}`}
              >
                <span className={`block overflow-hidden bg-paper-deep ${n === 0 ? 'aspect-[16/10]' : 'aspect-video'}`}>
                  <img
                    src={m.src}
                    alt={m.caption || 'Project screenshot'}
                    loading="lazy"
                    decoding="async"
                    onError={() => setFailed((s) => new Set(s).add(m.i))}
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </span>
              </button>
              {m.caption && <figcaption className="mt-3 max-w-[60ch] text-[0.92rem] text-mute">{m.caption}</figcaption>}
            </Reveal>
          ))}
        </div>
      )}

      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.caption || 'Screenshot'}
          className="on-dark fixed inset-0 z-[120] flex flex-col bg-ink/95 p-4 md:p-8"
          onClick={() => setOpen(null)}
        >
          <button
            type="button"
            autoFocus
            onClick={() => setOpen(null)}
            className="btn btn-ghost btn-sm ml-auto !text-paper"
            aria-label="Close"
          >
            Close <X size={16} strokeWidth={2} />
          </button>
          <div className="flex min-h-0 flex-1 items-center justify-center py-4">
            <img src={active.src} alt={active.caption || ''} className="max-h-full max-w-full object-contain" onClick={(e) => e.stopPropagation()} />
          </div>
          {active.caption && <p className="mx-auto max-w-[70ch] text-center text-[0.95rem] text-paper/80">{active.caption}</p>}
        </div>
      )}
    </div>
  )
}
