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
  )
}
