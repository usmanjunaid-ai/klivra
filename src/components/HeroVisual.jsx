<<<<<<< HEAD
import { Check, MessageCircle } from 'lucide-react'
import SalonMock from './previews/SalonMock.jsx'
import WhatsAppChat from './previews/WhatsAppChat.jsx'
import Tilt from './Tilt.jsx'

// Hero artwork: a website concept and an AI assistant demo stacked on a pine panel.
export default function HeroVisual() {
  return (
    <Tilt max={5} glare aria-hidden="true">
      <div className="relative h-[470px] w-full overflow-hidden rounded-[16px] border-[1.5px] border-ink bg-pine sm:h-auto sm:aspect-[6/5] lg:aspect-[4/5]">
        {/* Slow glowing blobs behind the cards */}
        <span className="blob -left-10 top-[40%] h-56 w-56 bg-lime/25" />
        <span className="blob -right-10 -top-10 h-48 w-48 bg-paper/10" style={{ animationDelay: '-5s' }} />

        {/* Drifting grid */}
        <div
          className="grid-pan absolute inset-0 opacity-[0.1]"
          style={{
            backgroundImage:
              'linear-gradient(var(--color-paper) 1px, transparent 1px), linear-gradient(90deg, var(--color-paper) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
        />

        <div className="float-a absolute left-[6%] top-[5%] h-[60%] w-[80%]">
          <div className="frame h-full w-full !shadow-[6px_6px_0_var(--color-lime)]">
            <SalonMock compact />
          </div>
        </div>
        <div className="float-b absolute bottom-[5%] right-[6%] h-[46%] w-[64%]">
          <div className="frame h-full w-full !shadow-[6px_6px_0_var(--color-lime)]">
            <WhatsAppChat />
          </div>
        </div>

        {/* Floating status chips */}
        <span
          className="chip-in label absolute right-[5%] top-[3%] z-10 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-ink bg-lime px-3 py-1.5 text-ink shadow-[3px_3px_0_var(--color-ink)]"
          style={{ animationDelay: '1.1s' }}
        >
          <Check size={13} strokeWidth={3} /> Website concept
        </span>
        <span
          className="chip-in label absolute bottom-[26%] left-[4%] z-10 hidden items-center gap-1.5 rounded-full border-[1.5px] border-ink bg-paper px-3 py-1.5 text-ink shadow-[3px_3px_0_var(--color-ink)] sm:inline-flex"
          style={{ animationDelay: '1.5s' }}
        >
          <MessageCircle size={13} strokeWidth={2.5} /> Interactive AI demo
        </span>

        <span className="label absolute bottom-[5.5%] left-[6%] hidden w-[28%] text-paper/70 sm:block">
          Website concept
          <br />+ AI assistant demo
        </span>
      </div>
    </Tilt>
=======
import CoverImage from './CoverImage.jsx'
import SupportPreview from './previews/SupportPreview.jsx'
import OutboundPreview from './previews/OutboundPreview.jsx'

// Hero artwork: real screenshots from two of our own builds, layered. No illustration.
// Each falls back to the built-in preview component if its file is missing.
export default function HeroVisual() {
  return (
    <figure className="relative pb-10 sm:pb-16" aria-label="Screenshots of two Klivra builds: a support agent and an outbound sales dashboard">
      <div className="frame">
        <div className="chrome" aria-hidden="true">
          <i /><i /><i />
          <span>Support agent · every reply shows its routing path</span>
        </div>
        <div className="aspect-[1918/922] bg-paper-light">
          <CoverImage src="/images/projects/ai-customer-support-agent/routing-trace-chat.png" alt="Support agent chat where each reply shows the classifier, agent and decision gate it passed through" fallback={<SupportPreview />} />
        </div>
      </div>

      <div className="frame absolute -bottom-0 left-[-4%] w-[54%] sm:left-[-9%]">
        <div className="chrome" aria-hidden="true">
          <i /><i /><i />
          <span>Outbound pipeline</span>
        </div>
        <div className="aspect-[1918/922] bg-paper-light">
          <CoverImage src="/images/projects/ai-outbound-system/overview.png" alt="Outbound dashboard showing the lead funnel from collected to booked" fallback={<OutboundPreview />} />
        </div>
      </div>

      <figcaption className="label absolute bottom-1 right-0 hidden w-[36%] text-mute sm:block">
        Our own builds, running on seeded demo data
      </figcaption>
    </figure>
>>>>>>> 4901a0e (Initial commit)
  )
}
