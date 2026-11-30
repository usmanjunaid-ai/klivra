import { Plus } from 'lucide-react'
import Reveal from './Reveal.jsx'

// Accessible accordion built on <details>: no extra state, keyboard accessible.
export default function Faq({ items, label = 'Questions', title = 'Straight answers.', id = 'faq-title', tone = '' }) {
  return (
    <section className={`border-t border-line py-16 md:py-24 ${tone}`} aria-labelledby={id}>
      <div className="wrap grid gap-10 md:grid-cols-12 md:gap-10">
        <Reveal className="md:col-span-4">
          <p className="label text-mute">{label}</p>
          <h2 id={id} className="display h-section mt-5">{title}</h2>
        </Reveal>
        <div className="md:col-span-8">
          {items.map((it, i) => (
            <Reveal key={it.q} delay={i * 40}>
              <details className="group border-t border-line last:border-b">
                <summary className="flex cursor-pointer items-start justify-between gap-6 py-6 font-display text-[1.1rem] font-medium leading-snug tracking-[-0.01em] md:text-[1.25rem]">
                  {it.q}
                  <Plus className="mt-1 shrink-0 text-mute transition-transform duration-300 group-open:rotate-45" size={22} strokeWidth={1.75} aria-hidden="true" />
                </summary>
                <p className="max-w-[62ch] pb-7 text-[1.02rem] text-soft">{it.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
