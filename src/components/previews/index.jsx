import SalonMock from './SalonMock.jsx'
import SplendidMock from './SplendidMock.jsx'
import WhatsAppChat from './WhatsAppChat.jsx'
import RagPreview from './RagPreview.jsx'
import AgentPreview from './AgentPreview.jsx'

// Maps the `preview` key in src/lib/projects.js to a demo component.
// `thumb` is the static version shown on cards; `full` is the interactive one on the project page,
// shown at `height` px so each demo fills its frame.
export const PREVIEWS = {
  salon: { thumb: SalonMock, full: SalonMock, height: 560 },
  splendid: { thumb: SplendidMock, full: SplendidMock, height: 560 },
  chat: { thumb: () => <WhatsAppChat instant />, full: () => <WhatsAppChat />, height: 560 },
  rag: { thumb: RagPreview, full: RagPreview, height: 340 },
  agents: { thumb: AgentPreview, full: AgentPreview, height: 430 },
}
