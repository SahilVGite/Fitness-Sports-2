import { useRef } from 'react'
import { disciplines } from '../../data/content'
import { gsap, useGSAP } from '../../lib/gsap'
import { image } from '../../lib/utils'
import SplitHeading from '../ui/SplitHeading'
import TransitionLink from '../ui/TransitionLink'
import { ArrowIcon } from '../ui/icons'

// Pinned on desktop: vertical scrolling drives the cards sideways.
// On small screens (or with reduced motion) it is a normal swipeable row.
export default function Disciplines() {
  const root = useRef(null)

  useGSAP(
    () => {
      const media = gsap.matchMedia()
      media.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const track = root.current.querySelector('.disc-track')
        const stage = root.current.querySelector('.disc-stage')
        const distance = () => track.scrollWidth - stage.clientWidth

        const slide = gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: stage,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            onUpdate: (self) => gsap.set('.disc-progress', { scaleX: self.progress }),
          },
        })

        gsap.utils.toArray('.disc-card').forEach((card) => {
          gsap.fromTo(
            card.querySelector('img'),
            { xPercent: -7 },
            {
              xPercent: 7,
              ease: 'none',
              scrollTrigger: { trigger: card, containerAnimation: slide, start: 'left right', end: 'right left', scrub: true },
            },
          )
        })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} aria-labelledby="disciplines-title">
      <div className="disc-stage flex flex-col justify-center py-24 motion-safe:lg:h-svh motion-safe:lg:min-h-[44rem] motion-safe:lg:overflow-hidden motion-safe:lg:pt-20 motion-safe:lg:pb-6">
        <div className="container-x mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow mb-3">Disciplines</p>
            <SplitHeading id="disciplines-title" className="text-[clamp(2.75rem,6vw,5rem)]">
              Pick your arena
            </SplitHeading>
          </div>
          <p className="flex items-center gap-2 text-sm font-bold text-mute uppercase">
            <span className="lg:hidden">Swipe</span>
            <span className="hidden lg:inline">Keep scrolling</span>
            <ArrowIcon className="size-4" />
          </p>
        </div>

        <div className="snap-x snap-mandatory overflow-x-auto motion-safe:lg:snap-none motion-safe:lg:overflow-visible">
          <ul className="disc-track flex w-max gap-4 px-[max(1.25rem,calc((100vw-90rem)/2+3rem))] lg:gap-6">
            {disciplines.map((item, index) => (
              <li key={item.name} className="disc-card w-[78vw] shrink-0 snap-center sm:w-[24rem] lg:w-[29rem]">
                <TransitionLink to="/programs#programs" data-cursor="Explore" className="group relative block h-[28rem] overflow-hidden rounded-3xl lg:h-[min(60svh,36rem)]">
                  <div className="absolute inset-0 transition-[scale,filter] duration-700 group-hover:scale-105 lg:grayscale lg:group-hover:grayscale-0">
                    <img src={image(item.image)} alt="" loading="lazy" className="absolute inset-y-0 -left-[10%] h-full w-[120%] max-w-none object-cover" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
                  <span className="display absolute top-5 right-6 text-5xl text-outline">0{index + 1}</span>
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <span className="rounded-full bg-volt px-3 py-1 text-[0.7rem] font-extrabold tracking-wider text-ink uppercase">{item.tag}</span>
                    <h3 className="display mt-3 text-5xl lg:text-6xl">{item.name}</h3>
                    <div className="grid transition-[grid-template-rows] duration-500 lg:grid-rows-[0fr] lg:group-hover:grid-rows-[1fr] lg:group-focus-visible:grid-rows-[1fr]">
                      <p className="overflow-hidden text-bone/80">
                        <span className="block pt-3">{item.text}</span>
                      </p>
                    </div>
                  </div>
                </TransitionLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="container-x mt-8 hidden motion-safe:lg:block">
          <div className="h-0.5 bg-line">
            <div className="disc-progress h-full origin-left scale-x-0 bg-volt" />
          </div>
        </div>
      </div>
    </section>
  )
}
