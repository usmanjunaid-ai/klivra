import { Fragment } from 'react'

// Small line-drawn sketches, one per service. Decorative only.
<<<<<<< HEAD
const box = 'border-[1.5px] border-ink bg-paper-light'

const VISUALS = {
  web: (
    <div className={`${box} rounded-[3px] p-4`}>
      <div className="flex items-center justify-between">
        <span className="h-2.5 w-14 rounded-full bg-ink" />
        <span className="flex gap-2"><i className="h-1.5 w-8 rounded-full bg-ink/25" /><i className="h-1.5 w-8 rounded-full bg-ink/25" /></span>
      </div>
      <div className="mt-6 h-5 w-4/5 rounded-[2px] bg-ink/15" />
      <div className="mt-2 h-5 w-3/5 rounded-[2px] bg-ink/15" />
      <span className="mt-6 inline-block rounded-[3px] border-[1.5px] border-ink bg-lime px-3 py-1.5 text-[11px] font-semibold">Find your appointment</span>
    </div>
  ),
  chat: (
    <div className="space-y-2 text-[12px]">
      <p className={`${box} max-w-[78%] rounded-[3px] px-3 py-2`}>Table for four at 8 PM?</p>
      <p className="ml-auto max-w-[78%] rounded-[3px] border-[1.5px] border-ink bg-lime px-3 py-2">Request captured. Checking availability.</p>
    </div>
  ),
  rag: (
    <div className={`${box} rounded-[3px] p-4 text-[13px]`}>
      The notice period is 30 days <sup className="rounded bg-lime px-1 font-mono text-[10px]">1</sup>
      <p className="mt-3 border-t border-ink/20 pt-2 font-mono text-[11px] text-mute">[1] Vendor_Agreement.pdf, p. 6</p>
    </div>
  ),
  flow: (
    <div className="flex items-center text-[11px] font-medium">
      {['Request', 'Intent', 'Reply', 'Ticket'].map((n, i) => (
        <Fragment key={n}>
          {i > 0 && <span className="h-px flex-1 bg-ink" />}
          <span className={`${box} rounded-[3px] px-2.5 py-1.5`}>{n}</span>
=======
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
>>>>>>> 4901a0e (Initial commit)
        </Fragment>
      ))}
    </div>
  ),
}

export default function ServiceVisual({ kind }) {
  return (
<<<<<<< HEAD
    <div aria-hidden="true" className="rounded-[3px] bg-paper-deep p-5">
=======
    <div aria-hidden="true" className="rounded-[12px] bg-paper-deep p-5">
>>>>>>> 4901a0e (Initial commit)
      {VISUALS[kind]}
    </div>
  )
}
