import { ArrowRight } from 'lucide-react'

const SERVICES = [
  ['Bridal Makeup', 'From PKR 25,000'],
  ['Hair Colour & Gloss', 'From PKR 8,000'],
  ['Signature Facial', 'PKR 4,500'],
  ['Manicure & Pedicure', 'PKR 3,500'],
]

// Website concept for a fictional beauty studio, shown inside a browser frame.
// `compact` drops the intro paragraph so the hero card does not clip the pricing list.
export default function SalonMock({ compact = false }) {
  return (
    <div className="flex h-full flex-col overflow-hidden bg-[#FBF7F0] text-[#3B2F2A]">
      <div className="flex items-center gap-2 border-b border-[#E8E1D8] px-3 py-2">
        <span className="flex gap-1.5" aria-hidden="true">
          <i className="h-2 w-2 rounded-full bg-[#D9D2C7]" />
          <i className="h-2 w-2 rounded-full bg-[#D9D2C7]" />
          <i className="h-2 w-2 rounded-full bg-[#D9D2C7]" />
        </span>
        <span className="mx-auto rounded bg-white/80 px-3 py-0.5 text-[10px] uppercase tracking-wide text-[#8A7B70]">Aurelle Beauty Studio · Website concept</span>
      </div>

      <div className="flex items-center justify-between px-5 py-3">
        <span className="font-serif text-[1.4rem] italic">Aurelle</span>
        <span className="text-[11px] text-[#8A7B70]">Beauty · Bridal · Hair · Wellness</span>
      </div>

      <div className="flex-1 overflow-hidden px-5 pb-5 pt-2">
        <h3 className={`font-serif font-normal leading-[1.02] tracking-tight text-[#3B2F2A] ${compact ? 'text-[1.7rem]' : 'text-[2.1rem]'}`}>
          Feel beautiful. Book effortlessly.
        </h3>
        {!compact && (
          <p className="mt-3 max-w-[40ch] text-[13px] leading-[1.5] text-[#6F6058]">
            Discover services designed around you, explore our latest work and find the perfect appointment.
          </p>
        )}
        <ul className={`${compact ? 'mt-3' : 'mt-5'} text-[13px]`}>
          {SERVICES.map(([name, price]) => (
            <li key={name} className={`flex items-center justify-between border-b border-[#E8E1D8] ${compact ? 'py-1.5' : 'py-2.5'}`}>
              <span>{name}</span>
              <span className="text-[#8A7B70]">{price}</span>
            </li>
          ))}
        </ul>
        <span className={`${compact ? 'mt-3' : 'mt-5'} inline-flex items-center gap-2 rounded-full bg-[#3B2F2A] px-5 py-2.5 text-[13px] font-medium text-[#FBF7F0]`}>
          Find your appointment
          <ArrowRight size={16} strokeWidth={1.75} />
        </span>
      </div>
    </div>
  )
}
