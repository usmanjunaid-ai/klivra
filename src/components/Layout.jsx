import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import CtaBand from './CtaBand.jsx'
import WhatsAppFab from './WhatsAppFab.jsx'
import { SITE, metaFor } from '../lib/site.js'

// Keeps the tab title and description in step with the current page, and handles scrolling between pages.
function useRouteEffects() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const m = metaFor(pathname)
    document.title = m.title
    const set = (sel, attr, val) => document.head.querySelector(sel)?.setAttribute(attr, val)
    set('meta[name="description"]', 'content', m.description)
    set('meta[property="og:title"]', 'content', m.title)
    set('meta[property="og:description"]', 'content', m.description)
    set('meta[name="twitter:title"]', 'content', m.title)
    set('meta[name="twitter:description"]', 'content', m.description)
    if (SITE.url) {
      const url = SITE.url + (pathname === '/' ? '/' : pathname)
      let link = document.head.querySelector('link[rel="canonical"]')
      if (!link) {
        link = document.createElement('link')
        link.rel = 'canonical'
        document.head.appendChild(link)
      }
      link.href = url
      set('meta[property="og:url"]', 'content', url)
    }
  }, [pathname])

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (el) return el.scrollIntoView()
    }
<<<<<<< HEAD
    window.scrollTo(0, 0)
=======
    window.scrollTo({ top: 0, behavior: 'instant' })
>>>>>>> 4901a0e (Initial commit)
  }, [pathname, hash])
}

export default function Layout() {
  useRouteEffects()
  const { pathname } = useLocation()
  return (
    <>
<<<<<<< HEAD
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-[3px] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
=======
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
>>>>>>> 4901a0e (Initial commit)
        Skip to content
      </a>
      <Header />
      <main id="main" key={pathname} className="page-enter">
        <Outlet />
      </main>
<<<<<<< HEAD
      {pathname !== '/contact' && <CtaBand />}
=======
      {pathname !== '/contact' && !pathname.startsWith('/direct') && <CtaBand />}
>>>>>>> 4901a0e (Initial commit)
      <Footer />
      <WhatsAppFab />
    </>
  )
}
