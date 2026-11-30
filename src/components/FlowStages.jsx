import { ChevronRight } from 'lucide-react'
import Reveal from './Reveal.jsx'

// Architecture diagram: one labelled row of steps per independent pipeline.
// Steps that are a gate or a human checkpoint are highlighted in lime.
const isGate = (n) => /gate|human|verifier/i.test(n)

export default function FlowStages({ stages, note }) {
  return (
    <div>
      {note && <p className="mb-8 max-w-[70ch] text-[1.05rem] text-soft">{note}</p>}
      {stages.map((stage, i) => (
        <div key={stage.title}>
          <Reveal delay={i * 80}>
            <p className="label text-mute">{stage.title}</p>
            <ol className="mt-3 flex flex-wrap items-center gap-y-3 rounded-[12px] border border-line bg-paper-light p-4 md:p-5">
              {stage.nodes.map((node, j) => (
                <li key={node} className="flex items-center">
                  <span
                    className={`inline-flex items-center gap-2 rounded-full border border-line px-3.5 py-2 text-[0.9rem] font-semibold leading-tight ${
                      isGate(node) ? 'bg-lime' : 'bg-white'
                    }`}
                  >
                    <span className="label text-mute">{String(j + 1).padStart(2, '0')}</span>
                    {node}
                  </span>
                  {j < stage.nodes.length - 1 && (
                    <ChevronRight size={18} strokeWidth={2} className="mx-1 shrink-0 text-ink/60" aria-hidden="true" />
                  )}
                </li>
              ))}
            </ol>
            {stage.note && <p className="mt-3 max-w-[70ch] text-[0.92rem] text-mute">{stage.note}</p>}
          </Reveal>
          {i < stages.length - 1 && <div className="ml-6 h-8 w-px bg-ink/40" aria-hidden="true" />}
        </div>
      ))}
    </div>
  )
}
