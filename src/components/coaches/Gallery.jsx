import { useEffect, useRef, useState } from 'react'
import { gallery } from '../../data/content'
import { gsap, reducedMotion, useGSAP } from '../../lib/gsap'
import { lockScroll } from '../../lib/scroll'
import { image } from '../../lib/utils'
import SectionHeading from '../ui/SectionHeading'
import { ArrowIcon, CloseIcon } from '../ui/icons'

const columns = [0, 1, 2].map((column) => gallery.map((item, index) => ({ ...item, index })).filter((item) => item.index % 3 === column))

const control = 'grid size-14 place-items-center rounded-full bg-panel transition-colors hover:bg-volt hover:text-ink'

export default function Gallery() {
  const root = useRef(null)
  const dialog = useRef(null)
  const [current, setCurrent] = useState(null)
  const isOpen = current !== null

  // Columns drift at different speeds.
  useGSAP(
    () => {
      const media = gsap.matchMedia()
      media.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        const drift = [90, 260, 150]
        gsap.utils.toArray('.gallery-column').forEach((column, index) => {
          gsap.fromTo(column, { y: drift[index] }, { y: -drift[index], ease: 'none', scrollTrigger: { trigger: '.gallery-window', start: 'top bottom', end: 'bottom top', scrub: true } })
        })
      })
    },
    { scope: root },
  )

  useGSAP(
    () => {
      if (current === null || reducedMotion()) return
      gsap.fromTo('.lightbox-img', { scale: 0.9, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.4, ease: 'power3.out' })
    },
    { dependencies: [current], scope: root },
  )

  useEffect(() => {
    if (!isOpen) return undefined
    if (!dialog.current.open) dialog.current.showModal()
    return lockScroll()
  }, [isOpen])

  const step = (direction) => setCurrent((index) => (index + direction + gallery.length) % gallery.length)

  return (
    <section ref={root} aria-labelledby="gallery-title" className="py-24">
      <div className="container-x">
        <SectionHeading id="gallery-title" eyebrow="The space" title="Look around" text="Tap any photo to view it full size." className="mb-12" />
      </div>

      <div className="gallery-window container-x overflow-hidden md:h-[120svh]">
        <div className="grid h-full grid-cols-2 items-center gap-3 md:grid-cols-3 md:gap-5">
          {columns.map((column, columnIndex) => (
            <ul key={columnIndex} className={`gallery-column flex flex-col gap-3 md:gap-5 ${columnIndex === 2 ? 'max-md:col-span-2 max-md:grid max-md:grid-cols-3' : ''}`}>
              {column.map((item) => (
                <li key={item.image}>
                  <button type="button" data-cursor="Zoom" onClick={() => setCurrent(item.index)} className="group block aspect-[4/5] w-full overflow-hidden rounded-2xl">
                    <img src={image(item.image)} alt={item.alt} loading="lazy" className="size-full object-cover transition-[scale,filter] duration-700 group-hover:scale-110 md:grayscale md:group-hover:grayscale-0" />
                  </button>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <dialog
        ref={dialog}
        aria-label="Photo viewer"
        onClose={() => setCurrent(null)}
        onClick={(event) => event.target === dialog.current && dialog.current.close()}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight') step(1)
          if (event.key === 'ArrowLeft') step(-1)
        }}
        className="m-auto h-dvh max-h-none w-screen max-w-none bg-transparent p-4 text-bone backdrop:bg-black/90"
      >
        {isOpen && (
          <div className="pointer-events-none flex h-full flex-col items-center justify-center gap-5">
            <img src={image(gallery[current].image)} alt={gallery[current].alt} className="lightbox-img pointer-events-auto max-h-[75dvh] max-w-full rounded-2xl object-contain" />
            <p className="text-center text-sm text-mute">{gallery[current].alt}</p>
            <div className="pointer-events-auto flex items-center gap-3">
              <button type="button" aria-label="Previous photo" onClick={() => step(-1)} className={control}>
                <ArrowIcon className="size-5 rotate-180" />
              </button>
              <button type="button" aria-label="Close viewer" onClick={() => dialog.current.close()} className={control}>
                <CloseIcon />
              </button>
              <button type="button" aria-label="Next photo" onClick={() => step(1)} className={control}>
                <ArrowIcon />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  )
}
