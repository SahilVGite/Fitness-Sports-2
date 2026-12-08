import { useEffect, useRef } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'
import { lockScroll } from '../../lib/scroll'

export default function Preloader({ onReveal, onDone }) {
  const root = useRef(null)
  const count = useRef(null)

  useEffect(() => lockScroll(), [])

  useGSAP(
    () => {
      const progress = { value: 0 }
      gsap
        .timeline()
        .from('.pre-word', { yPercent: 110, duration: 0.7, stagger: 0.12, ease: 'power4.out' }, 0)
        .to(
          progress,
          {
            value: 100,
            duration: 1.5,
            ease: 'power2.inOut',
            onUpdate: () => {
              count.current.textContent = Math.round(progress.value)
            },
          },
          0,
        )
        .to('.pre-bar', { scaleX: 1, duration: 1.5, ease: 'power2.inOut' }, 0)
        .to('.pre-content', { autoAlpha: 0, y: -40, duration: 0.3 })
        .add(onReveal)
        .to(root.current, { yPercent: -100, duration: 0.8, ease: 'power4.inOut' }, '<')
        .add(onDone)
    },
    { scope: root },
  )

  return (
    <div ref={root} role="status" aria-label="Loading" className="fixed inset-0 z-[80] bg-ink">
      <div className="pre-content container-x flex h-full flex-col justify-end pb-10">
        <p className="display text-[clamp(3rem,10vw,8rem)]">
          {['Warm', 'up.'].map((word) => (
            <span key={word} className="mr-[0.25em] inline-block overflow-hidden align-bottom">
              <span className="pre-word inline-block">{word}</span>
            </span>
          ))}
        </p>
        <div className="mt-6 flex items-end gap-6">
          <div className="mb-3 h-1 flex-1 bg-line">
            <div className="pre-bar h-full origin-left scale-x-0 bg-volt" />
          </div>
          <p className="display w-[2.6em] text-right text-6xl text-volt tabular-nums sm:text-8xl">
            <span ref={count}>0</span>
          </p>
        </div>
      </div>
    </div>
  )
}
