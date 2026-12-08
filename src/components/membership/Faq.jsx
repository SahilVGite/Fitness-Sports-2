import { useState } from 'react'
import { faqs } from '../../data/content'
import { ScrollTrigger } from '../../lib/gsap'
import Reveal from '../ui/Reveal'
import SplitHeading from '../ui/SplitHeading'
import { PlusIcon } from '../ui/icons'

export default function Faq() {
  const [open, setOpen] = useState(0)

  return (
    <section aria-labelledby="faq-title" className="container-x grid gap-12 py-24 lg:grid-cols-[1fr_1.6fr]">
      <div className="lg:sticky lg:top-32 lg:self-start">
        <p className="eyebrow mb-4">FAQ</p>
        <SplitHeading id="faq-title" className="text-[clamp(2.75rem,6vw,5rem)]">
          Good questions
        </SplitHeading>
      </div>

      <Reveal as="ul" stagger={0.08} className="border-t border-line">
        {faqs.map((item, index) => {
          const isOpen = open === index
          return (
            <li key={item.q} className="border-b border-line">
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-${index}`}
                  onClick={() => setOpen(isOpen ? null : index)}
                  className="group flex w-full items-center justify-between gap-6 py-6 text-left text-lg font-extrabold md:text-2xl"
                >
                  <span className={`transition-colors group-hover:text-volt ${isOpen ? 'text-volt' : ''}`}>{item.q}</span>
                  <span className={`grid size-11 shrink-0 place-items-center rounded-full border transition-all duration-500 ${isOpen ? 'rotate-45 border-volt bg-volt text-ink' : 'border-line'}`}>
                    <PlusIcon />
                  </span>
                </button>
              </h3>
              <div
                id={`faq-${index}`}
                inert={!isOpen}
                onTransitionEnd={() => ScrollTrigger.refresh()}
                className={`grid transition-[grid-template-rows] duration-500 ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
              >
                <div className="overflow-hidden">
                  <p className="max-w-xl pb-7 leading-relaxed text-mute">{item.a}</p>
                </div>
              </div>
            </li>
          )
        })}
      </Reveal>
    </section>
  )
}
