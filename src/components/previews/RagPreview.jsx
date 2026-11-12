import { FileText, Search } from 'lucide-react'

const DOCS = [
  { name: 'HR_Policy_2025.pdf', meta: '42 pages', used: true },
  { name: 'Vendor_Agreement.pdf', meta: '18 pages', used: true },
  { name: 'Onboarding_SOP.pdf', meta: '12 pages', used: false },
]

// Document library on the left, cited answer on the right.
export default function RagPreview() {
  return (
    <div className="grid h-full gap-5 overflow-hidden bg-white p-5 text-[#1B2420] sm:grid-cols-5">
      <div className="sm:col-span-2">
        <p className="label text-[#6B746E]">Documents</p>
        <ul className="mt-3 space-y-2">
          {DOCS.map((d) => (
            <li
              key={d.name}
              className={`flex items-center gap-2.5 rounded-md border px-3 py-2.5 text-[12px] ${
                d.used ? 'border-[#2F6F5B] bg-[#EEF5F1]' : 'border-[#E3E6E2] text-[#6B746E]'
              }`}
            >
              <FileText size={16} strokeWidth={1.75} className="shrink-0" />
              <span className="min-w-0">
                <span className="block truncate">{d.name}</span>
                <span className="text-[#6B746E]">{d.meta}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="sm:col-span-3">
        <div className="flex items-center gap-2 rounded-md border border-[#D9DDD8] bg-[#F7F8F6] px-3 py-2.5 text-[12px]">
          <Search size={14} className="shrink-0 text-[#6B746E]" />
          What is the notice period for ending a contract?
        </div>
        <div className="mt-3 rounded-md border border-[#D9DDD8] p-4 text-[13px] leading-[1.6]">
          Either party can end the agreement with 30 days written notice{' '}
          <sup className="rounded bg-[#D5F25C] px-1 font-mono text-[10px] text-[#101613]">1</sup>. During the probation period the notice is 7 days{' '}
          <sup className="rounded bg-[#D5F25C] px-1 font-mono text-[10px] text-[#101613]">2</sup>.
        </div>
        <ul className="mt-3 space-y-1.5 text-[12px] text-[#6B746E]">
          <li><span className="font-mono text-[#101613]">[1]</span> Vendor_Agreement.pdf, p. 6</li>
          <li><span className="font-mono text-[#101613]">[2]</span> HR_Policy_2025.pdf, p. 14</li>
        </ul>
      </div>
    </div>
  )
}
