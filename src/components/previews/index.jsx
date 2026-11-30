import WhatsAppChat from './WhatsAppChat.jsx'
import RagPreview from './RagPreview.jsx'
import AgentPreview from './AgentPreview.jsx'
import OutboundPreview from './OutboundPreview.jsx'
import SupportPreview from './SupportPreview.jsx'
import DirectPreview from './DirectPreview.jsx'

// Maps the `preview` key in src/lib/projects.js to a demo component.
// `thumb` is the static version shown on cards; `full` is the interactive one on the project page,
// shown at `height` px so each demo fills its frame.
export const PREVIEWS = {
  chat: { thumb: () => <WhatsAppChat instant />, full: () => <WhatsAppChat />, height: 560 },
  rag: { thumb: RagPreview, full: RagPreview, height: 340 },
  agents: { thumb: AgentPreview, full: AgentPreview, height: 430 },
  outbound: { thumb: OutboundPreview, full: OutboundPreview, height: 430 },
  direct: { thumb: DirectPreview, full: DirectPreview, height: 460 },
  support: { thumb: SupportPreview, full: SupportPreview, height: 460 },
}
