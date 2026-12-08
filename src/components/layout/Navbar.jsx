import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router'
import { club, navLinks } from '../../data/content'
import { gsap, ScrollTrigger, useGSAP } from '../../lib/gsap'
import { lockScroll } from '../../lib/scroll'
import Button from '../ui/Button'
import TransitionLink from '../ui/TransitionLink'

export default function Navbar() {
  const { pathname } = useLocation()
  const header = useRef(null)
  const progress = useRef(null)
  // Remembering which page the menu was opened on closes it on navigation.
  const [openOn, setOpenOn] = useState(null)
  const open = openOn === pathname

  useGSAP(() => {
    ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        gsap.set(progress.current, { scaleX: self.progress })
        const y = self.scroll()
        header.current.dataset.scrolled = y > 40
        header.current.dataset.hidden = y > 400 && self.direction === 1
      },
    })
  })

  useEffect(() => {
    header.current.dataset.scrolled = false
    header.current.dataset.hidden = false
  }, [pathname])

  useEffect(() => {
    if (!open) return undefined
    const unlock = lockScroll()
    const onKey = (event) => event.key === 'Escape' && setOpenOn(null)
    window.addEventListener('keydown', onKey)
    return () => {
      unlock()
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      <div ref={progress} aria-hidden="true" className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left scale-x-0 bg-volt" />

      <header
        ref={header}
        className={`fixed inset-x-0 top-0 z-50 border-b border-transparent transition-[translate,background-color,border-color] duration-500 data-[scrolled=true]:border-line data-[scrolled=true]:bg-ink/80 data-[scrolled=true]:backdrop-blur-md ${open ? '' : 'data-[hidden=true]:-translate-y-full'}`}
      >
        <div className="container-x flex h-20 items-center justify-between">
          <TransitionLink to="/" className="group flex items-center gap-3" aria-label={`${club.name} home`}>
            <span className="display grid size-10 place-items-center rounded-lg bg-volt text-lg text-ink transition-transform duration-500 group-hover:rotate-[-10deg]">
              F&amp;S
            </span>
            <span className="display text-lg tracking-wide max-[400px]:hidden">{club.name}</span>
          </TransitionLink>

          <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
            {navLinks.map((link) => (
              <TransitionLink
                key={link.to}
                to={link.to}
                aria-current={pathname === link.to ? 'page' : undefined}
                className="group relative py-2 text-sm font-bold tracking-wide uppercase"
              >
                <span className="relative block overflow-hidden">
                  <span className="block transition-transform duration-500 group-hover:-translate-y-full">{link.label}</span>
                  <span aria-hidden="true" className="absolute inset-0 translate-y-full text-volt transition-transform duration-500 group-hover:translate-y-0">
                    {link.label}
                  </span>
                </span>
                <span className="absolute inset-x-0 bottom-0 h-0.5 scale-x-0 bg-volt transition-transform duration-300 group-aria-[current=page]:scale-x-100" />
              </TransitionLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-block">
              <Button to="/membership#trial" className="!px-5 !py-3 !text-xs">
                Free week
              </Button>
            </span>
            <button
              type="button"
              className="grid size-11 place-items-center rounded-full border border-line lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpenOn(open ? null : pathname)}
            >
              <span className="relative block h-3 w-5">
                <span className={`absolute left-0 h-0.5 w-full bg-bone transition-all duration-300 ${open ? 'top-[5px] rotate-45' : 'top-0'}`} />
                <span className={`absolute left-0 h-0.5 w-full bg-bone transition-all duration-300 ${open ? 'top-[5px] -rotate-45' : 'top-[10px]'}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        inert={!open}
        data-lenis-prevent
        className={`fixed inset-0 z-40 overflow-y-auto bg-ink pt-28 pb-10 transition-[clip-path] duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] lg:hidden ${open ? '[clip-path:inset(0_0_0%_0)]' : 'pointer-events-none [clip-path:inset(0_0_100%_0)]'}`}
      >
        <nav aria-label="Mobile" className="container-x flex flex-col">
          {navLinks.map((link, index) => (
            <TransitionLink
              key={link.to}
              to={link.to}
              onClick={() => link.to === pathname && setOpenOn(null)}
              aria-current={pathname === link.to ? 'page' : undefined}
              className="overflow-hidden border-b border-line py-4 aria-[current=page]:text-volt"
            >
              <span
                className={`display block text-5xl transition-transform duration-700 ${open ? 'translate-y-0' : 'translate-y-[120%]'}`}
                style={{ transitionDelay: open ? `${200 + index * 80}ms` : '0ms' }}
              >
                {link.label}
              </span>
            </TransitionLink>
          ))}
          <p className="mt-8 text-sm text-mute">
            {club.address}
            <br />
            {club.email}
          </p>
        </nav>
      </div>
    </>
  )
}
