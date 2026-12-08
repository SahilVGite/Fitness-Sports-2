import { useRef } from 'react'
import { useIntro } from '../../hooks/useIntro'
import { gsap, reducedMotion, useGSAP } from '../../lib/gsap'
import { image } from '../../lib/utils'

export default function PageHero({ eyebrow, lines, text, photo, alt }) {
  const root = useRef(null)

  useIntro((timeline) => {
    timeline
      .fromTo('.ph-reveal', { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'power4.inOut' })
      .from('.ph-img', { scale: 1.4, duration: 1.8 }, 0)
      .from('.ph-line', { yPercent: 112, duration: 1, stagger: 0.12 }, 0.35)
      .from('.ph-fade', { y: 30, autoAlpha: 0, stagger: 0.1, duration: 0.8 }, 0.7)
  }, root)

  useGSAP(
    () => {
      if (reducedMotion()) return
      gsap
        .timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } })
        .to('.ph-parallax', { yPercent: 25 }, 0)
        .to('.ph-title', { yPercent: -18 }, 0)
    },
    { scope: root },
  )

  return (
    <section ref={root} className="relative flex min-h-[36rem] flex-col justify-end overflow-hidden pt-32 pb-12 md:h-[88svh]">
      <div className="ph-parallax absolute inset-0">
        <div className="ph-reveal absolute inset-0 overflow-hidden">
          <img src={image(photo)} alt={alt} fetchPriority="high" className="ph-img size-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/30" />
        </div>
      </div>

      <div className="container-x relative">
        <p className="ph-fade eyebrow mb-5">{eyebrow}</p>
        <h1 className="ph-title display text-[clamp(3.5rem,min(13vw,22svh),12rem)]">
          {lines.map((line, index) => (
            <span key={line} className="block overflow-hidden pt-[0.08em]">
              <span className={`ph-line block ${index === lines.length - 1 ? 'text-volt' : ''}`}>{line}</span>
            </span>
          ))}
        </h1>
        <p className="ph-fade mt-6 max-w-xl text-lg leading-relaxed text-bone/80">{text}</p>
      </div>
    </section>
  )
}
