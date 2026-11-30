import { Fragment } from 'react'

// Small line-drawn sketches, one per service. Decorative only.
const box = 'border border-line bg-paper-light'

const VISUALS = {
  chat: (
    <div className="space-y-2 text-[12px]">
      <p className={`${box} max-w-[78%] rounded-[12px] px-3 py-2`}>Table for four at 8 PM?</p>
      <p className="ml-auto max-w-[78%] rounded-[12px] border border-line bg-lime px-3 py-2">Request captured. Checking availability.</p>
    </div>
  ),
  rag: (
    <div className={`${box} rounded-[12px] p-4 text-[13px]`}>
      The notice period is 30 days <sup className="rounded bg-lime px-1 font-mono text-[10px]">1</sup>
      <p className="mt-3 border-t border-line pt-2 font-mono text-[11px] text-mute">[1] Vendor_Agreement.pdf, p. 6</p>
    </div>
  ),
  flow: (
    <div className="flex flex-wrap items-center gap-y-2 text-[11px] font-medium">
      {['Request', 'Intent', 'Reply', 'Ticket'].map((n, i) => (
        <Fragment key={n}>
          {i > 0 && <span className="h-px min-w-2 flex-1 bg-pine/40" />}
          <span className={`${box} rounded-[12px] px-2.5 py-1.5`}>{n}</span>
        </Fragment>
      ))}
    </div>
  ),
}

export default function ServiceVisual({ kind }) {
  return (
    <div aria-hidden="true" className="rounded-[12px] bg-paper-deep p-5">
      {VISUALS[kind]}
    </div>
  )
}
