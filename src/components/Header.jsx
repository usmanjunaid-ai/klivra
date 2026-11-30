import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import KMark from './KMark.jsx'
import { NAV_LINKS } from '../lib/site.js'
import { DIRECT } from '../lib/directContent.js'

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
    const mq = window.matchMedia('(min-width: 1024px)')
    const onChange = (e) => e.matches && setOpen(false)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return (
    <header className={`sticky top-0 z-50 border-b transition-colors duration-200 ${scrolled || open ? 'border-line' : 'border-transparent'}`}>
      {/* Frosted background lives in its own layer so it never traps the fixed mobile menu */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-paper/90 backdrop-blur-md" />
      <nav aria-label="Primary" className="wrap flex h-[68px] items-center justify-between">
        <div className="flex items-center gap-3">
          <Link to="/" className="flex items-center gap-2.5" aria-label="Klivra Studio, home">
            <KMark size={30} />
            <span className="font-display text-[1.1rem] font-semibold tracking-[-0.03em]">
              Klivra<span className="font-normal text-mute"> Studio</span>
            </span>
          </Link>
          {pathname.replace(/\/$/, '').startsWith('/direct') && <span className="tag">{DIRECT.nav.tag}</span>}
        </div>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                className={({ isActive }) =>
                  `rounded-full px-3.5 py-2 text-[0.92rem] font-medium transition-colors ${
                    isActive ? 'bg-paper-deep text-ink' : 'text-soft hover:bg-paper-deep/70 hover:text-ink'
                  }`
                }
              >
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link to="/contact" className="btn btn-ink btn-sm hidden lg:inline-flex">
            Start a project <ArrowUpRight size={16} strokeWidth={2} />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line lg:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        className={`fixed inset-x-0 bottom-0 top-[68px] overflow-y-auto bg-paper transition-opacity duration-200 lg:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <ul className="wrap flex flex-col pt-2">
          {NAV_LINKS.map((l) => (
            <li key={l.to} className="border-b border-line">
              <NavLink to={l.to} className={({ isActive }) => `flex items-center justify-between py-5 font-display text-[1.9rem] font-semibold tracking-[-0.03em] ${isActive ? 'text-pine' : ''}`}>
                {l.label}
                <ArrowUpRight size={22} strokeWidth={1.5} className="text-mute" aria-hidden="true" />
              </NavLink>
            </li>
          ))}
        </ul>
        <div className="wrap pb-10 pt-8">
          <Link to="/contact" className="btn btn-primary w-full">
            Start a project <ArrowUpRight size={18} strokeWidth={2} />
          </Link>
          <p className="mt-5 text-center text-[0.9rem] text-mute">A conversation first, then a fixed quote.</p>
        </div>
      </div>
    </header>
  )
}
