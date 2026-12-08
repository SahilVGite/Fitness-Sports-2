import { useRef, useState } from 'react'
import { useIntro } from '../../hooks/useIntro'
import { gsap, reducedMotion, useGSAP } from '../../lib/gsap'
import { getNextClass, image } from '../../lib/utils'
import Button from '../ui/Button'
import TransitionLink from '../ui/TransitionLink'

export default function Hero() {
  const root = useRef(null)
  const [next] = useState(() => getNextClass())

  useIntro((timeline) => {
    timeline
      .from('.hero-img', { scale: 1.35, duration: 2, ease: 'power3.out' })
      .from('.hero-line', { yPercent: 112, duration: 1.1, stagger: 0.14 }, 0.1)
      .from('.hero-fade', { y: 36, autoAlpha: 0, duration: 0.9, stagger: 0.1 }, 0.5)
  }, root)

  useGSAP(
    () => {
      if (reducedMotion()) return
      gsap
        .timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } })
        .to('.hero-media', { yPercent: 28, scale: 1.08 }, 0)
        .to('.hero-row-1', { xPercent: -12 }, 0)
        .to('.hero-row-2', { xPercent: 12 }, 0)
        .to('.hero-content', { autoAlpha: 0.15 }, 0)
    },
    { scope: root },
  )

  return (
    <section ref={root} className="relative flex min-h-svh flex-col justify-end overflow-hidden pt-24 pb-10">
      <div className="hero-media absolute inset-0">
        <img src={image('hero')} alt="Athlete performing a kettlebell exercise in a dimly lit gym" fetchPriority="high" className="hero-img size-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/70 to-transparent" />
      </div>

      <TransitionLink
        to="/membership#trial"
        aria-label="Claim your free week"
        data-cursor="Join"
        className="hero-fade absolute top-28 right-[6%] hidden size-36 place-items-center rounded-full border border-bone/20 bg-ink/40 backdrop-blur-sm md:grid"
      >
        <svg viewBox="0 0 100 100" aria-hidden="true" className="animate-spin-slow absolute inset-1">
          <path id="badge-circle" d="M50 50m-39 0a39 39 0 1 1 78 0a39 39 0 1 1-78 0" fill="none" />
          <text className="fill-bone text-[8.6px] font-extrabold tracking-[0.2em] uppercase">
            <textPath href="#badge-circle" textLength="243">
              Free week · Free week · Free week ·
            </textPath>
          </text>
        </svg>
        <span className="display text-3xl text-volt">7d</span>
      </TransitionLink>

      <div className="hero-content container-x relative">
        <p className="hero-fade eyebrow mb-4">Fitness &amp; Sports Club · Since 2016</p>

        <h1 className="display text-[clamp(4rem,min(17vw,25svh),16rem)] leading-[0.92]">
          <span className="hero-row-1 block overflow-hidden pt-[0.08em]">
            <span className="hero-line block">Outwork</span>
          </span>
          <span className="hero-row-2 block overflow-hidden pt-[0.08em]">
            <span className="hero-line block text-volt">Yesterday</span>
          </span>
        </h1>

        <div className="mt-8 grid items-end gap-8 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="hero-fade max-w-lg text-lg leading-relaxed text-bone/85">
              Strength, sport and recovery under one roof. Coached sessions that meet you where you are and move you forward.
            </p>
            <div className="hero-fade mt-7 flex flex-wrap gap-3">
              <Button to="/membership#trial">Start free week</Button>
              <Button to="/programs" variant="ghost">
                Explore programs
              </Button>
            </div>
          </div>

          {next && (
            <TransitionLink
              to="/programs#schedule"
              className="hero-fade group w-full rounded-2xl border border-bone/15 bg-ink/50 p-5 backdrop-blur-md transition-colors hover:border-volt sm:w-80"
            >
              <span className="flex items-center gap-2 text-xs font-extrabold tracking-widest text-mute uppercase">
                <span className="relative flex size-2">
                  <span className="absolute inset-0 animate-ping rounded-full bg-volt" />
                  <span className="relative size-2 rounded-full bg-volt" />
                </span>
                Next class
              </span>
              <span className="display mt-3 block text-3xl transition-colors group-hover:text-volt">{next.program.name}</span>
              <span className="mt-1 block text-sm text-mute">
                {next.label} {next.time} · {next.program.minutes} min · Coach {next.coach}
              </span>
            </TransitionLink>
          )}
        </div>
      </div>
    </section>
  )
}
