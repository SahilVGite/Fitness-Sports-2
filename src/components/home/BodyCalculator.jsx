import { useState } from 'react'
import { findProgram } from '../../lib/utils'
import AnimatedNumber from '../ui/AnimatedNumber'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import TransitionLink from '../ui/TransitionLink'
import { ArrowIcon } from '../ui/icons'
import { activityLevels, BMI_MAX, BMI_MIN, bodyMetrics, goals } from './bodyMetrics'

const sliders = [
  { key: 'age', label: 'Age', unit: 'yrs', min: 18, max: 80 },
  { key: 'height', label: 'Height', unit: 'cm', min: 140, max: 210 },
  { key: 'weight', label: 'Weight', unit: 'kg', min: 40, max: 160 },
]

function Choices({ legend, options, value, onChange, columns }) {
  return (
    <fieldset>
      <legend className="mb-3 text-xs font-extrabold tracking-widest text-mute uppercase">{legend}</legend>
      <div className={`grid gap-2 ${columns}`}>
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            aria-pressed={value === option.id}
            onClick={() => onChange(option.id)}
            className="rounded-xl border border-line px-3 py-3 text-sm font-bold transition-colors hover:border-bone aria-pressed:border-volt aria-pressed:bg-volt aria-pressed:text-ink"
          >
            {option.label}
          </button>
        ))}
      </div>
    </fieldset>
  )
}

export default function BodyCalculator() {
  const [input, setInput] = useState({ sex: 'female', age: 28, height: 170, weight: 68, activity: 'light', goal: 'build' })
  const set = (key) => (value) => setInput((current) => ({ ...current, [key]: value }))

  const result = bodyMetrics(input)
  const program = findProgram(goals.find((goal) => goal.id === input.goal).programId)
  const marker = Math.min(100, Math.max(0, ((result.bmi - BMI_MIN) / (BMI_MAX - BMI_MIN)) * 100))

  return (
    <section aria-labelledby="numbers-title" className="container-x py-24">
      <SectionHeading id="numbers-title" eyebrow="Interactive" title="Know your numbers" text="Move the sliders to get a starting point for food and training. Your coach refines it at the intro assessment." className="mb-12" />

      <Reveal className="grid overflow-hidden rounded-3xl border border-line lg:grid-cols-2">
        <div className="space-y-8 bg-panel p-6 md:p-10">
          <Choices
            legend="Body type used for the formula"
            columns="grid-cols-2"
            value={input.sex}
            onChange={set('sex')}
            options={[
              { id: 'female', label: 'Female' },
              { id: 'male', label: 'Male' },
            ]}
          />

          {sliders.map(({ key, label, unit, min, max }) => (
            <label key={key} className="block">
              <span className="flex items-baseline justify-between">
                <span className="text-xs font-extrabold tracking-widest text-mute uppercase">{label}</span>
                <span className="display text-3xl tabular-nums">
                  {input[key]} <span className="text-base text-mute">{unit}</span>
                </span>
              </span>
              <input
                type="range"
                min={min}
                max={max}
                value={input[key]}
                onChange={(event) => set(key)(Number(event.target.value))}
                className="range mt-2"
                style={{ '--fill': `${((input[key] - min) / (max - min)) * 100}%` }}
              />
            </label>
          ))}

          <Choices legend="Training per week" columns="grid-cols-2 sm:grid-cols-4" value={input.activity} onChange={set('activity')} options={activityLevels} />
          <Choices legend="Your goal" columns="grid-cols-3" value={input.goal} onChange={set('goal')} options={goals} />
        </div>

        <div className="flex flex-col justify-between gap-10 bg-volt p-6 text-ink md:p-10">
          <div>
            <p className="text-xs font-extrabold tracking-widest uppercase">Body mass index</p>
            <p className="display text-[clamp(5rem,12vw,10rem)] tabular-nums">
              <AnimatedNumber value={result.bmi} decimals={1} />
            </p>
            <p className="font-extrabold" aria-live="polite">
              {result.label}
            </p>

            <div className="relative mt-5 h-3 rounded-full bg-ink/20" aria-hidden="true">
              <span className="absolute inset-y-0 rounded-full bg-ink/35" style={{ left: '14%', width: '26%' }} />
              <span className="absolute top-1/2 size-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-volt bg-ink transition-[left] duration-500" style={{ left: `${marker}%` }} />
            </div>
            <div className="mt-2 flex justify-between text-xs font-bold opacity-70">
              <span>{BMI_MIN}</span>
              <span>Darker band: 18.5 – 25</span>
              <span>{BMI_MAX}</span>
            </div>
          </div>

          <dl className="grid grid-cols-3 gap-3 border-y border-ink/25 py-6">
            {[
              ['Calories', result.calories, 0, 'kcal / day'],
              ['Protein', result.protein, 0, 'g / day'],
              ['Water', result.water, 1, 'L / day'],
            ].map(([label, value, decimals, unit]) => (
              <div key={label}>
                <dt className="text-xs font-extrabold tracking-widest uppercase">{label}</dt>
                <dd className="display mt-2 text-4xl tabular-nums md:text-5xl">
                  <AnimatedNumber value={value} decimals={decimals} />
                </dd>
                <dd className="text-xs font-bold opacity-70">{unit}</dd>
              </div>
            ))}
          </dl>

          <div>
            {result.noDeficit && (
              <p className="mb-4 rounded-xl bg-ink p-4 text-sm font-semibold text-bone">
                Your BMI is below the healthy range, so no calorie deficit has been applied. Please talk to a health professional first.
              </p>
            )}
            <TransitionLink to="/programs#programs" className="group flex items-center justify-between gap-4 rounded-2xl bg-ink p-5 text-bone">
              <span>
                <span className="text-xs font-extrabold tracking-widest text-volt uppercase">Good place to start</span>
                <span className="display mt-1 block text-3xl">{program.name}</span>
              </span>
              <ArrowIcon className="size-7 shrink-0 transition-transform group-hover:translate-x-2" />
            </TransitionLink>
            <p className="mt-3 text-xs font-semibold opacity-70">General estimates for adults, not medical advice. BMI does not account for muscle mass.</p>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
