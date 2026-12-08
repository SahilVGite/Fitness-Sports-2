import { useRef, useState } from 'react'
import { currency, plans } from '../../data/content'
import { gsap, reducedMotion, useGSAP } from '../../lib/gsap'
import { findProgram, image } from '../../lib/utils'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import { ArrowIcon } from '../ui/icons'

const questions = [
  {
    id: 'goal',
    title: 'What do you want most?',
    options: [
      { id: 'strength', label: 'Get stronger' },
      { id: 'engine', label: 'Burn energy, build stamina' },
      { id: 'move', label: 'Move without stiffness' },
      { id: 'sport', label: 'Get better at a sport' },
    ],
  },
  {
    id: 'level',
    title: 'How experienced are you?',
    options: [
      { id: 0, label: 'Brand new' },
      { id: 1, label: 'Some training behind me' },
      { id: 2, label: 'I train seriously' },
    ],
  },
  {
    id: 'days',
    title: 'How often can you train?',
    options: [
      { id: 'base', label: 'Once a week' },
      { id: 'performance', label: '2–4 days a week' },
      { id: 'elite', label: '5+ days, with 1:1 coaching' },
    ],
  },
]

// Recommendation per goal, indexed by experience level.
const matches = {
  strength: ['iron-foundations', 'iron-foundations', 'barbell-club'],
  engine: ['engine-room', 'engine-room', 'fight-camp'],
  move: ['core-studio', 'flow-restore', 'flow-restore'],
  sport: ['run-club', 'swim-squad', 'court-lab'],
}

export default function ProgramFinder({ onView }) {
  const stage = useRef(null)
  const [answers, setAnswers] = useState({})
  const [step, setStep] = useState(0)
  const done = step === questions.length

  useGSAP(
    () => {
      if (reducedMotion()) return
      gsap.from('.finder-item', { x: 60, autoAlpha: 0, stagger: 0.07, duration: 0.5, ease: 'power3.out' })
    },
    { dependencies: [step], scope: stage, revertOnUpdate: true },
  )

  const answer = (id) => {
    setAnswers((current) => ({ ...current, [questions[step].id]: id }))
    setStep(step + 1)
  }

  const program = done ? findProgram(matches[answers.goal][answers.level]) : null
  const plan = done ? plans.find((item) => item.id === answers.days) : null

  return (
    <section aria-labelledby="finder-title" className="container-x py-24">
      <SectionHeading id="finder-title" eyebrow="Program finder" title="Three taps to your plan" text="Not sure where to begin? Answer three quick questions and we’ll point you to the right room." className="mb-12" />

      <Reveal className="overflow-hidden rounded-3xl border border-line bg-panel">
        <div className="h-1.5 bg-line">
          <div className="h-full origin-left bg-volt transition-transform duration-500" style={{ transform: `scaleX(${step / questions.length})` }} />
        </div>

        <div ref={stage} className="min-h-[24rem] overflow-hidden p-6 md:p-12" aria-live="polite">
          {!done && (
            <div key={step}>
              <p className="finder-item text-sm font-extrabold tracking-widest text-mute uppercase">
                Question {step + 1} of {questions.length}
              </p>
              <h3 className="finder-item display mt-3 text-4xl md:text-6xl">{questions[step].title}</h3>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {questions[step].options.map((option) => (
                  <div key={option.id} className="finder-item">
                    <button
                      type="button"
                      onClick={() => answer(option.id)}
                      className="group flex w-full items-center justify-between gap-4 rounded-2xl border border-line p-6 text-left text-lg font-bold transition-colors hover:border-volt hover:bg-volt hover:text-ink"
                    >
                      {option.label}
                      <ArrowIcon className="size-5 shrink-0 transition-transform group-hover:translate-x-2" />
                    </button>
                  </div>
                ))}
              </div>
              {step > 0 && (
                <button type="button" onClick={() => setStep(step - 1)} className="finder-item mt-8 text-sm font-bold text-mute underline underline-offset-4 hover:text-bone">
                  Back
                </button>
              )}
            </div>
          )}

          {done && (
            <div className="grid items-center gap-8 md:grid-cols-2">
              <div className="finder-item h-64 overflow-hidden rounded-2xl md:h-80">
                <img src={image(program.image)} alt="" className="size-full object-cover" />
              </div>
              <div>
                <p className="finder-item eyebrow">Your match</p>
                <h3 className="finder-item display mt-4 text-5xl md:text-7xl">{program.name}</h3>
                <p className="finder-item mt-4 text-lg text-mute">{program.blurb}</p>
                <p className="finder-item mt-2 font-bold">
                  Suggested membership: <span className="text-volt">{plan.name}</span> from {currency}
                  {plan.annual}/month billed yearly
                </p>
                <div className="finder-item mt-7 flex flex-wrap items-center gap-4">
                  <Button onClick={() => onView(program)}>View program</Button>
                  <button
                    type="button"
                    onClick={() => {
                      setAnswers({})
                      setStep(0)
                    }}
                    className="text-sm font-bold text-mute underline underline-offset-4 hover:text-bone"
                  >
                    Start over
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Reveal>
    </section>
  )
}
