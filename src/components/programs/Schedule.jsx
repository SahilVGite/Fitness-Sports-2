import { useRef, useState } from 'react'
import { days, schedule } from '../../data/content'
import { gsap, reducedMotion, ScrollTrigger, useGSAP } from '../../lib/gsap'
import { findProgram, image, todayIndex } from '../../lib/utils'
import SectionHeading from '../ui/SectionHeading'

export default function Schedule({ onView }) {
  const root = useRef(null)
  const [today] = useState(() => todayIndex())
  const [day, setDay] = useState(today)

  useGSAP(
    () => {
      ScrollTrigger.refresh()
      if (reducedMotion()) return
      gsap.from('.session-row', { y: 28, autoAlpha: 0, stagger: 0.07, duration: 0.5, ease: 'power3.out' })
    },
    { dependencies: [day], scope: root, revertOnUpdate: true },
  )

  return (
    <section ref={root} id="schedule" aria-labelledby="schedule-title" className="container-x py-24">
      <SectionHeading id="schedule-title" eyebrow="Timetable" title="This week" text="Pick a day to see what’s on. Tap a class for the details." className="mb-10" />

      <div role="group" aria-label="Choose a day" className="mb-8 grid grid-cols-7 gap-1 rounded-2xl bg-panel p-1.5">
        {days.map((label, index) => (
          <button
            key={label}
            type="button"
            aria-pressed={day === index}
            onClick={() => setDay(index)}
            className="relative rounded-xl py-3 text-xs font-extrabold uppercase transition-colors hover:bg-line aria-pressed:bg-volt aria-pressed:text-ink sm:text-sm"
          >
            {label}
            {today === index && (
              <span className="absolute bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full bg-current">
                <span className="sr-only">Today</span>
              </span>
            )}
          </button>
        ))}
      </div>

      <ul className="border-t border-line">
        {schedule[day].map((item) => {
          const program = findProgram(item.programId)
          return (
            <li key={`${day}-${item.time}`} className="session-row border-b border-line">
              <button type="button" onClick={() => onView(program)} className="group relative flex w-full items-center gap-4 overflow-hidden px-2 py-5 text-left md:gap-8 md:px-5">
                <span aria-hidden="true" className="absolute inset-0 origin-left scale-x-0 bg-volt transition-transform duration-500 group-hover:scale-x-100" />
                <span className="display relative w-20 shrink-0 text-2xl tabular-nums transition-colors group-hover:text-ink md:w-28 md:text-4xl">{item.time}</span>
                <span className="relative min-w-0 flex-1 transition-colors group-hover:text-ink">
                  <span className="display block text-2xl md:text-4xl">{program.name}</span>
                  <span className="block text-sm opacity-70">
                    Coach {item.coach} · {program.minutes} min · {program.level}
                  </span>
                </span>
                <span className="relative hidden h-16 w-28 shrink-0 translate-x-6 overflow-hidden rounded-lg opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100 sm:block">
                  <img src={image(program.image)} alt="" loading="lazy" className="size-full object-cover" />
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
