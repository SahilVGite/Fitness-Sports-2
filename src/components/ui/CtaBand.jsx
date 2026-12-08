import { useRef } from 'react'
import { gsap, reducedMotion, useGSAP } from '../../lib/gsap'
import { image } from '../../lib/utils'
import Button from './Button'
import SplitHeading from './SplitHeading'

export default function CtaBand({ title = 'Your first week is on us', to = '/membership#trial', action = 'Claim free week' }) {
  const root = useRef(null)

  useGSAP(
    () => {
      if (reducedMotion()) return
      gsap.fromTo(
        '.cta-panel',
        { clipPath: 'inset(8% 8% 8% 8% round 48px)' },
        { clipPath: 'inset(0% 0% 0% 0% round 24px)', ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 90%', end: 'center center', scrub: true } },
      )
      gsap.fromTo(
        '.cta-img',
        { yPercent: -10 },
        { yPercent: 10, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } },
      )
    },
    { scope: root },
  )

  return (
    <section ref={root} className="container-x py-24">
      <div className="cta-panel relative grid min-h-[32rem] place-items-center overflow-hidden rounded-3xl px-6 py-20 text-center">
        <img src={image('cta-volleyball')} alt="" loading="lazy" className="cta-img absolute inset-x-0 -top-[12%] h-[124%] w-full object-cover" />
        <div className="absolute inset-0 bg-ink/55" />
        <div className="relative">
          <SplitHeading className="mx-auto max-w-4xl text-[clamp(3rem,8vw,7rem)]">{title}</SplitHeading>
          <p className="mx-auto mt-5 mb-9 max-w-md text-bone/85">One assessment, any class, no card required. Bring shoes and a water bottle.</p>
          <Button to={to}>{action}</Button>
        </div>
      </div>
    </section>
  )
}
