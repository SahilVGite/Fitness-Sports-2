import { useEffect, useRef } from 'react'
import { gsap, reducedMotion, useGSAP } from '../../lib/gsap'
import { lockScroll } from '../../lib/scroll'
import { image } from '../../lib/utils'
import Button from '../ui/Button'
import { CheckIcon, CloseIcon } from '../ui/icons'

/** Slide-in panel with program details. Uses <dialog> for focus handling. */
export default function ProgramDrawer({ program, onClose }) {
  const dialog = useRef(null)

  useGSAP(
    () => {
      if (!program) return
      if (!dialog.current.open) dialog.current.showModal()
      if (reducedMotion()) return
      gsap.fromTo('.drawer-panel', { xPercent: 100 }, { xPercent: 0, duration: 0.6, ease: 'power4.out' })
      gsap.from('.drawer-item', { y: 30, autoAlpha: 0, stagger: 0.06, delay: 0.2, duration: 0.5 })
    },
    { dependencies: [program], scope: dialog },
  )

  useEffect(() => (program ? lockScroll() : undefined), [program])

  const finish = () => {
    dialog.current.close()
    onClose()
  }

  const close = () => {
    const panel = dialog.current.querySelector('.drawer-panel')
    if (reducedMotion() || !panel) finish()
    else gsap.to(panel, { xPercent: 100, duration: 0.4, ease: 'power3.in', onComplete: finish })
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby="drawer-title"
      onCancel={(event) => {
        event.preventDefault()
        close()
      }}
      onClick={(event) => event.target === dialog.current && close()}
      className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-xl overflow-hidden bg-transparent p-0 text-bone backdrop:bg-black/75"
    >
      {program && (
        <div className="drawer-panel h-full overflow-y-auto overscroll-contain bg-panel" data-lenis-prevent>
          <div className="relative h-72">
            <img src={image(program.image)} alt="" className="size-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-panel to-transparent" />
            <button type="button" onClick={close} aria-label="Close details" className="absolute top-5 right-5 grid size-12 place-items-center rounded-full bg-ink/70 transition-colors hover:bg-volt hover:text-ink">
              <CloseIcon />
            </button>
          </div>

          <div className="space-y-7 px-7 pb-10">
            <div className="drawer-item">
              <p className="eyebrow">{program.category}</p>
              <h2 id="drawer-title" className="display mt-3 text-5xl">
                {program.name}
              </h2>
              <p className="mt-3 text-lg text-mute">{program.blurb}</p>
            </div>

            <dl className="drawer-item grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-line">
              {[
                ['Level', program.level],
                ['Block length', `${program.weeks} weeks`],
                ['Sessions', `${program.perWeek} per week`],
                ['Duration', `${program.minutes} min`],
              ].map(([term, value]) => (
                <div key={term} className="bg-ink p-4">
                  <dt className="text-xs font-bold tracking-widest text-mute uppercase">{term}</dt>
                  <dd className="mt-1 font-extrabold">{value}</dd>
                </div>
              ))}
            </dl>

            <ul className="drawer-item space-y-3">
              {program.points.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckIcon className="mt-0.5 size-5 shrink-0 text-volt" />
                  {point}
                </li>
              ))}
            </ul>

            <div className="drawer-item">
              <Button
                to="/membership#trial"
                magnetic={false}
                className="w-full"
                onClick={() => dialog.current.close()}
              >
                Try it free
              </Button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  )
}
