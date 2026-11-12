import { MessageCircle } from 'lucide-react'

const SERVICES = ['Hair', 'Skin', 'Bridal makeup', 'Nails', 'Mehndi', 'Perfumes']

// Stylised preview of the Splendid Beauty Salon & Spa demo site (live at the project's liveUrl).
export default function SplendidMock() {
  return (
    <div className="flex h-full flex-col overflow-hidden bg-[#292522] text-[#F3EBDD]">
      <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2">
        <span className="flex gap-1.5" aria-hidden="true">
          <i className="h-2 w-2 rounded-full bg-white/25" />
          <i className="h-2 w-2 rounded-full bg-white/25" />
          <i className="h-2 w-2 rounded-full bg-white/25" />
        </span>
        <span className="mx-auto rounded bg-white/10 px-3 py-0.5 text-[10px] uppercase tracking-wide text-white/60">Splendid Beauty Salon and Spa</span>
      </div>
      <div className="flex-1 px-5 pb-5 pt-6">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#D8B98A]">North Nazimabad, Karachi</p>
        <h3 className="mt-3 font-serif text-[2.1rem] font-normal leading-[1.02] text-[#F3EBDD]">Discover your most beautiful self.</h3>
        <ul className="mt-5 flex flex-wrap gap-2 text-[12px]">
          {SERVICES.map((s) => (
            <li key={s} className="rounded-full border border-[#D8B98A]/50 px-3 py-1 text-[#E9DCC6]">{s}</li>
          ))}
        </ul>
        <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#D8B98A] px-5 py-2.5 text-[13px] font-medium text-[#292522]">
          <MessageCircle size={16} strokeWidth={2} /> Book on WhatsApp
        </span>
      </div>
    </div>
  )
}
