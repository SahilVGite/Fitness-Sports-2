import { useState } from 'react'
import { currency, plans } from '../../data/content'
import AnimatedNumber from '../ui/AnimatedNumber'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import TiltCard from '../ui/TiltCard'
import { CheckIcon } from '../ui/icons'

export default function Pricing({ onChoose }) {
  const [annual, setAnnual] = useState(true)

  return (
    <section aria-labelledby="pricing-title" className="container-x py-24">
      <SectionHeading id="pricing-title" eyebrow="Plans" title="Pick your pace" text="No joining fee. Switch plans whenever your training changes." className="mb-10" />

      <div role="group" aria-label="Billing period" className="relative mb-12 grid w-full max-w-sm grid-cols-2 rounded-full border border-line p-1.5">
        <span aria-hidden="true" className={`absolute inset-y-1.5 left-1.5 w-[calc(50%-0.375rem)] rounded-full bg-volt transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${annual ? 'translate-x-full' : ''}`} />
        {[
          [false, 'Monthly'],
          [true, 'Yearly · save 20%'],
        ].map(([value, label]) => (
          <button key={label} type="button" aria-pressed={annual === value} onClick={() => setAnnual(value)} className="relative rounded-full py-3 text-sm font-extrabold transition-colors aria-pressed:text-ink">
            {label}
          </button>
        ))}
      </div>

      <Reveal stagger={0.15} className="grid items-stretch gap-5 lg:grid-cols-3">
        {plans.map((plan) => (
          <div key={plan.id}>
            <TiltCard max={5} className={`flex h-full flex-col rounded-3xl border p-8 ${plan.featured ? 'border-volt bg-volt/[0.07]' : 'border-line bg-panel'}`}>
              {plan.featured && <p className="absolute -top-3.5 left-8 rounded-full bg-volt px-4 py-1.5 text-xs font-extrabold tracking-wider text-ink uppercase">Most popular</p>}
              <h3 className="display text-4xl">{plan.name}</h3>
              <p className="mt-2 text-mute">{plan.text}</p>
              <p className="mt-8 flex items-end gap-2">
                <span className={`display text-8xl tabular-nums ${plan.featured ? 'text-volt' : ''}`}>
                  {currency}
                  <AnimatedNumber value={annual ? plan.annual : plan.monthly} />
                </span>
                <span className="pb-3 text-sm font-bold text-mute">/ month</span>
              </p>
              <p className="mt-1 text-sm text-mute">{annual ? `Billed yearly at ${currency}${plan.annual * 12}` : 'Billed monthly, cancel anytime'}</p>
              <ul className="mt-8 mb-10 space-y-4 border-t border-line pt-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <CheckIcon className="mt-0.5 size-5 shrink-0 text-volt" />
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="relative z-10 mt-auto">
                <Button variant={plan.featured ? 'volt' : 'ghost'} magnetic={false} className="w-full" onClick={() => onChoose(plan.id)}>
                  Choose {plan.name}
                </Button>
              </div>
            </TiltCard>
          </div>
        ))}
      </Reveal>
    </section>
  )
}
