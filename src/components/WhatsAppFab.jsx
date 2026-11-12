import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'
import { whatsappLink } from '../lib/site.js'

// Floating WhatsApp button. Appears after the first screen and stays out of the way on the Contact page.
export default function WhatsAppFab() {
  const [past, setPast] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > 600)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const show = past && pathname !== '/contact'
  return (
    <a
      href={whatsappLink("Hi Klivra Studio, I'd like to discuss a project.")}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Klivra Studio on WhatsApp"
      tabIndex={show ? 0 : -1}
      style={{ bottom: 'calc(1.25rem + env(safe-area-inset-bottom, 0px))' }}
      className={`fab-ring fixed right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full border-[1.5px] border-ink bg-lime text-ink shadow-[3px_3px_0_var(--color-ink)] transition-all duration-300 hover:-translate-y-1 hover:rotate-[-6deg] ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
      }`}
    >
      <MessageCircle size={24} strokeWidth={2} />
    </a>
  )
}
