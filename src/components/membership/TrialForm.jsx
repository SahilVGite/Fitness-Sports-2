import { useRef, useState } from 'react'
import { club, plans } from '../../data/content'
import { gsap, reducedMotion, ScrollTrigger, useGSAP } from '../../lib/gsap'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import SplitHeading from '../ui/SplitHeading'

const times = ['Morning', 'Midday', 'Evening']
const empty = { name: '', email: '', phone: '', time: 'Evening' }

const fields = [
  { id: 'name', label: 'Full name', type: 'text', autoComplete: 'name' },
  { id: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { id: 'phone', label: 'Phone (optional)', type: 'tel', autoComplete: 'tel' },
]

function validate({ name, email, phone }) {
  const errors = {}
  if (name.trim().length < 2) errors.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = 'Please enter a valid email address.'
  if (phone.trim() && !/^[+\d][\d\s()-]{6,}$/.test(phone.trim())) errors.phone = 'Please enter a valid phone number, or leave it blank.'
  return errors
}

function Chips({ legend, options, value, onChange }) {
  return (
    <fieldset>
      <legend className="mb-3 text-xs font-extrabold tracking-widest uppercase">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={value === id}
            onClick={() => onChange(id)}
            className="rounded-full border border-ink/30 px-5 py-2.5 text-sm font-bold transition-colors hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-bone"
          >
            {label}
          </button>
        ))}
      </div>
    </fieldset>
  )
}

export default function TrialForm({ plan, onPlanChange }) {
  const root = useRef(null)
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const set = (key, value) => {
    setValues((current) => ({ ...current, [key]: value }))
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }))
  }

  const submit = (event) => {
    event.preventDefault()
    const found = validate(values)
    setErrors(found)
    const firstInvalid = Object.keys(found)[0]
    if (firstInvalid) {
      event.currentTarget.elements[firstInvalid].focus()
      return
    }
    // TODO: send `values` and `plan` to your backend or form service here.
    setSent(true)
  }

  useGSAP(
    () => {
      if (!sent) return
      ScrollTrigger.refresh()
      if (reducedMotion()) return
      gsap
        .timeline()
        .from('.success-badge', { scale: 0, duration: 0.6, ease: 'back.out(2)' })
        .from('.success-tick', { strokeDashoffset: 40, duration: 0.5, ease: 'power2.out' })
        .from('.success-copy', { y: 24, autoAlpha: 0, stagger: 0.1 }, '-=0.2')
    },
    { dependencies: [sent], scope: root },
  )

  return (
    <section ref={root} id="trial" aria-labelledby="trial-title" className="container-x py-24">
      <Reveal className="grid overflow-hidden rounded-3xl bg-volt text-ink lg:grid-cols-[1fr_1.2fr]">
        <div className="flex flex-col justify-between gap-10 border-ink/20 p-7 md:p-12 lg:border-r">
          <div>
            <SplitHeading id="trial-title" className="text-[clamp(3rem,6vw,5.5rem)]">
              Start your free week
            </SplitHeading>
            <p className="mt-5 max-w-sm font-semibold">Tell us a little about you and when you like to train. A coach will plan your first session.</p>
          </div>
          <address className="space-y-1 text-sm font-bold not-italic">
            <p>{club.address}</p>
            <p>{club.email}</p>
            <p>{club.phone}</p>
          </address>
        </div>

        <div className="p-7 md:p-12">
          {sent ? (
            <div role="status" className="grid h-full min-h-[26rem] place-content-center justify-items-center text-center">
              <span className="success-badge grid size-24 place-items-center rounded-full bg-ink text-volt">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="size-12" aria-hidden="true">
                  <path className="success-tick" strokeDasharray="40" d="M4 12.5l5 5L20 6.5" />
                </svg>
              </span>
              <p className="success-copy display mt-6 text-5xl">Nice one, {values.name.trim().split(' ')[0]}</p>
              <p className="success-copy mt-3 max-w-sm font-semibold">
                {values.time} sessions, {plans.find((item) => item.id === plan).name} plan. Your details look good.
              </p>
              <p className="success-copy mt-2 text-sm">Demo form: nothing has been sent yet.</p>
              <button
                type="button"
                onClick={() => {
                  setValues(empty)
                  setSent(false)
                }}
                className="success-copy mt-6 text-sm font-extrabold underline underline-offset-4"
              >
                Fill in another
              </button>
            </div>
          ) : (
            <form noValidate onSubmit={submit} className="space-y-7">
              {fields.map((field) => (
                <div key={field.id}>
                  <label htmlFor={`trial-${field.id}`} className="text-xs font-extrabold tracking-widest uppercase">
                    {field.label}
                  </label>
                  <input
                    id={`trial-${field.id}`}
                    name={field.id}
                    type={field.type}
                    autoComplete={field.autoComplete}
                    value={values[field.id]}
                    onChange={(event) => set(field.id, event.target.value)}
                    aria-invalid={Boolean(errors[field.id])}
                    aria-describedby={errors[field.id] ? `trial-${field.id}-error` : undefined}
                    className="mt-1 w-full border-b-2 border-ink/30 bg-transparent py-3 text-xl font-bold transition-colors focus:border-ink focus-visible:outline-ink aria-invalid:border-red-700"
                  />
                  {errors[field.id] && (
                    <p id={`trial-${field.id}-error`} className="mt-2 text-sm font-bold text-red-800">
                      {errors[field.id]}
                    </p>
                  )}
                </div>
              ))}

              <Chips legend="Preferred time" value={values.time} onChange={(value) => set('time', value)} options={times.map((time) => [time, time])} />
              <Chips legend="Plan you're curious about" value={plan} onChange={onPlanChange} options={plans.map((item) => [item.id, item.name])} />

              <Button type="submit" variant="ink">
                Request free week
              </Button>
            </form>
          )}
        </div>
      </Reveal>
    </section>
  )
}
