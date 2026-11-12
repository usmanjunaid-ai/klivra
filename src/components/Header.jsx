import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import KMark from './KMark.jsx'
import ScrollProgress from './ScrollProgress.jsx'
import { NAV_LINKS } from '../lib/site.js'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  // Lock page scroll while the mobile menu is open; close on Escape or when resized to desktop.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const onChange = (e) => e.matches && setOpen(false)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return (
    <header className={`sticky top-0 z-50 border-b transition-shadow duration-300 ${scrolled ? 'border-ink/30 shadow-[0_8px_24px_-16px_rgba(16,22,19,0.35)]' : 'border-ink/20'}`}>
      {/* Frosted background lives in its own layer so it never traps the fixed mobile menu */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-paper/90 backdrop-blur-md" />
      <nav aria-label="Primary" className="wrap flex h-[68px] items-center justify-between">
        <Link to="/" className="group flex items-center gap-2.5" aria-label="Klivra Studio, home">
          <KMark size={30} className="transition-transform duration-500 ease-out group-hover:rotate-[-8deg] group-hover:scale-110" />
          <span className="font-display text-[1.15rem] font-extrabold tracking-[-0.03em]">
            Klivra<span className="font-medium text-mute"> Studio</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                className={({ isActive }) =>
                  `rounded-full px-3.5 py-2 text-[0.95rem] font-medium transition-colors ${
                    isActive ? 'bg-lime text-ink' : 'text-soft hover:-translate-y-px hover:bg-paper-deep hover:text-ink'
                  }`
                }
              >
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link to="/contact" className="btn btn-ink btn-sm hidden md:inline-flex">
            Start a project <ArrowUpRight size={16} strokeWidth={2} />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[3px] border-[1.5px] border-ink md:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        className={`fixed inset-x-0 bottom-0 top-[68px] overflow-y-auto bg-paper transition-opacity duration-200 md:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <ul className="wrap flex flex-col pt-4">
          {[{ label: 'Home', to: '/' }, ...NAV_LINKS, { label: 'Contact', to: '/contact' }].map((l, i) => (
            <li key={l.to} className="border-b border-ink/20">
              <NavLink to={l.to} end={l.to === '/'} className="flex items-baseline gap-4 py-5">
                {({ isActive }) => (
                  <>
                    <span className="label text-mute">{String(i + 1).padStart(2, '0')}</span>
                    <span className={`display text-[2.4rem] ${isActive ? 'hl' : ''}`}>{l.label}</span>
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
      <ScrollProgress />
    </header>
  )
}
