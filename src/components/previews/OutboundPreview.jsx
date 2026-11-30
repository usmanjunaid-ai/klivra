import { Check, Mail, Pause } from 'lucide-react'

const STATS = [
  { k: 'Leads', v: '248' },
  { k: 'HOT', v: '19' },
  { k: 'WARM', v: '86' },
  { k: 'COLD', v: '143' },
]

const QUEUE = [
  { name: 'Sample Dental Clinic A', score: 84, hook: 'Recently opened a second location' },
  { name: 'Sample Dental Clinic B', score: 77, hook: 'Booking page has no online scheduling' },
  { name: 'Sample Dental Clinic C', score: 72, hook: 'Hiring a front-desk coordinator' },
]

// Illustrative sample of the review queue: HOT leads held for a human before anything sends.
export default function OutboundPreview() {
  return (
    <div className="h-full overflow-hidden bg-white p-5 text-[#1B2420]">
      <div className="flex items-center justify-between">
        <p className="label text-[#6B746E]">Pipeline control</p>
        <span className="label rounded-full border border-[#101613] bg-[#D5F25C] px-2 py-0.5 text-[#101613]">Sample data</span>
      </div>

      <dl className="mt-3.5 grid grid-cols-4 gap-2">
        {STATS.map(({ k, v }) => (
          <div key={k} className="rounded-md border border-[#D9DDD8] bg-[#F7F8F6] px-3 py-2">
            <dt className="label text-[10px] text-[#6B746E]">{k}</dt>
            <dd className="text-[18px] font-bold leading-tight">{v}</dd>
          </div>
        ))}
      </dl>

      <p className="label mt-4 text-[#6B746E]">Review queue · HOT leads</p>
      <ul className="mt-2.5 space-y-2">
        {QUEUE.map((l) => (
          <li key={l.name} className="flex items-center gap-3 rounded-md border border-[#D9DDD8] px-3 py-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#101613] bg-[#D5F25C] font-mono text-[13px] font-medium text-[#101613]">
              {l.score}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[13px] font-semibold">{l.name}</span>
              <span className="flex items-center gap-1.5 truncate text-[12px] text-[#5A635D]">
                <Mail size={12} className="shrink-0" /> {l.hook}
              </span>
            </span>
            <span className="hidden shrink-0 items-center gap-1.5 sm:flex">
              <span className="flex h-7 w-7 items-center justify-center rounded-md border border-[#101613] bg-[#101613] text-[#F2EEE5]">
                <Check size={14} strokeWidth={2.25} />
              </span>
              <span className="flex h-7 w-7 items-center justify-center rounded-md border border-[#D9DDD8] text-[#5A635D]">
                <Pause size={13} strokeWidth={2} />
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
