import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import TransitionProvider from '../../context/TransitionProvider'
import { ScrollTrigger } from '../../lib/gsap'
import { startSmoothScroll } from '../../lib/scroll'
import Cursor from './Cursor'
import Footer from './Footer'
import Navbar from './Navbar'

export default function Layout() {
  const { pathname } = useLocation()

  useEffect(() => startSmoothScroll(), [])

  useEffect(() => {
    ScrollTrigger.clearScrollMemory('manual')
    // Web fonts change text height, so measure again once they arrive.
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
  }, [])

  return (
    <TransitionProvider>
      <a
        href="#content"
        className="sr-only z-[95] rounded-full bg-volt px-5 py-3 font-bold text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="content" className="overflow-x-clip">
        <Outlet />
      </main>
      {/* Remounted per page so its scroll triggers are measured after the page's. */}
      <Footer key={pathname} />
      <Cursor />
    </TransitionProvider>
  )
}
