import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'
import { whatsappLink } from '../lib/site.js'
<<<<<<< HEAD
=======
import { DEMO_MESSAGE } from '../lib/directContent.js'
>>>>>>> 4901a0e (Initial commit)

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
<<<<<<< HEAD
  return (
    <a
      href={whatsappLink("Hi Klivra Studio, I'd like to discuss a project.")}
=======
  const onDirect = pathname.replace(/\/$/, '').startsWith('/direct')
  return (
    <a
      href={whatsappLink(onDirect ? DEMO_MESSAGE : "Hi Klivra Studio, I'd like to discuss a project.")}
>>>>>>> 4901a0e (Initial commit)
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Klivra Studio on WhatsApp"
      tabIndex={show ? 0 : -1}
      style={{ bottom: 'calc(1.25rem + env(safe-area-inset-bottom, 0px))' }}
<<<<<<< HEAD
      className={`fab-ring fixed right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full border-[1.5px] border-ink bg-lime text-ink shadow-[3px_3px_0_var(--color-ink)] transition-all duration-300 hover:-translate-y-1 hover:rotate-[-6deg] ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
      }`}
    >
      <MessageCircle size={24} strokeWidth={2} />
=======
      className={`fixed right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-lime text-ink shadow-[0_8px_24px_-8px_rgba(16,22,19,0.5)] transition-all duration-300 hover:bg-lime-deep ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
      }`}
    >
      <MessageCircle size={22} strokeWidth={2} />
>>>>>>> 4901a0e (Initial commit)
    </a>
  )
}
