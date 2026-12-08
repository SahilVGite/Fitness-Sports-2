import { useRef, useState } from 'react'
import { club, navLinks } from '../../data/content'
import { gsap, reducedMotion, useGSAP } from '../../lib/gsap'
import { scrollToTop } from '../../lib/scroll'
import Magnetic from '../ui/Magnetic'
import TransitionLink from '../ui/TransitionLink'
import { ArrowIcon } from '../ui/icons'

const wordmark = 'Fitness&Sports'.split('')

export default function Footer() {
  const root = useRef(null)
  const [year] = useState(() => new Date().getFullYear())

  useGSAP(
    () => {
      if (reducedMotion()) return
      gsap.from('.footer-letter', {
        yPercent: 100,
        stagger: 0.05,
        ease: 'power2.out',
        scrollTrigger: { trigger: '.footer-word', start: 'top bottom', end: 'bottom bottom', scrub: 0.6 },
      })
    },
    { scope: root },
  )

  return (
    <footer ref={root} className="relative overflow-hidden border-t border-line bg-ink pt-20">
      <div className="container-x grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <p className="display text-3xl">Show up. We’ll do the rest.</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-mute">
            A sports club for strength, speed and recovery, coached by people who watch every rep.
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="eyebrow">Explore</h2>
          <ul className="mt-5 space-y-3">
            {navLinks.map((link) => (
              <li key={link.to}>
                <TransitionLink to={link.to} className="group inline-flex items-center gap-2 font-semibold transition-colors hover:text-volt">
                  {link.label}
                  <ArrowIcon className="size-4 -translate-x-2 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                </TransitionLink>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="eyebrow">Hours</h2>
          <dl className="mt-5 space-y-3 text-sm">
            {club.hours.map(([day, time]) => (
              <div key={day}>
                <dt className="text-mute">{day}</dt>
                <dd className="font-bold">{time}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h2 className="eyebrow">Visit</h2>
          <address className="mt-5 space-y-3 text-sm not-italic">
            <p>{club.address}</p>
            <p>
              <a className="hover:text-volt" href={`mailto:${club.email}`}>
                {club.email}
              </a>
            </p>
            <p>{club.phone}</p>
          </address>
        </div>
      </div>

      <p aria-hidden="true" className="footer-word display mt-16 flex justify-center overflow-hidden pt-2 text-[13vw] leading-none whitespace-nowrap">
        {wordmark.map((letter, index) => (
          <span key={index} className={`footer-letter inline-block ${letter === '&' ? 'mx-[0.1em] text-volt' : ''}`}>
            {letter}
          </span>
        ))}
      </p>

      <div className="container-x flex flex-wrap items-center justify-between gap-4 border-t border-line py-6 text-xs text-mute">
        <p>
          © {year} {club.name}. All rights reserved.
        </p>
        <Magnetic>
          <button
            type="button"
            onClick={() => scrollToTop({ smooth: true })}
            className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 font-bold text-bone uppercase transition-colors hover:border-volt hover:text-volt"
          >
            Back to top <ArrowIcon className="size-4 -rotate-90" />
          </button>
        </Magnetic>
      </div>
    </footer>
  )
}
