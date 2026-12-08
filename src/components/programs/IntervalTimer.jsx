import { useEffect, useRef, useState } from 'react'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import { PauseIcon, PlayIcon, ResetIcon, SoundIcon } from '../ui/icons'

const presets = [
  { id: 'tabata', name: 'Tabata', work: 20, rest: 10, rounds: 8 },
  { id: 'hiit', name: 'HIIT 40/20', work: 40, rest: 20, rounds: 10 },
  { id: 'boxing', name: 'Boxing rounds', work: 180, rest: 60, rounds: 5 },
]

const READY_SECONDS = 5
const RADIUS = 140
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

const phaseStyle = {
  ready: { label: 'Get ready', text: 'text-bone', stroke: 'stroke-bone' },
  work: { label: 'Work', text: 'text-volt', stroke: 'stroke-volt' },
  rest: { label: 'Rest', text: 'text-ember', stroke: 'stroke-ember' },
  done: { label: 'Done. Nice work', text: 'text-volt', stroke: 'stroke-volt' },
}

function buildPhases({ work, rest, rounds }) {
  const phases = [{ type: 'ready', seconds: READY_SECONDS, round: 1 }]
  for (let round = 1; round <= rounds; round += 1) {
    phases.push({ type: 'work', seconds: work, round })
    if (round < rounds) phases.push({ type: 'rest', seconds: rest, round })
  }
  return phases
}

function locate(phases, elapsed) {
  let start = 0
  for (let index = 0; index < phases.length; index += 1) {
    const length = phases[index].seconds * 1000
    if (elapsed < start + length) {
      return { ...phases[index], index, remaining: start + length - elapsed, progress: (elapsed - start) / length }
    }
    start += length
  }
  const last = phases[phases.length - 1]
  return { type: 'done', round: last.round, index: phases.length, remaining: 0, progress: 1 }
}

const clock = (seconds) => (seconds >= 60 ? `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}` : String(seconds))

export default function IntervalTimer() {
  const [preset, setPreset] = useState(presets[0])
  const [elapsed, setElapsed] = useState(0)
  const [started, setStarted] = useState(false)
  const [sound, setSound] = useState(true)
  const audio = useRef(null)
  const lastPhase = useRef(0)

  const phases = buildPhases(preset)
  const total = phases.reduce((sum, phase) => sum + phase.seconds * 1000, 0)
  const phase = locate(phases, elapsed)
  const running = started && elapsed < total
  const style = phaseStyle[phase.type]

  useEffect(() => {
    if (!running) return undefined
    let previous = performance.now()
    const id = setInterval(() => {
      const now = performance.now()
      const delta = now - previous
      previous = now
      setElapsed((value) => Math.min(total, value + delta))
    }, 100)
    return () => clearInterval(id)
  }, [running, total])

  // Beep whenever a new phase begins.
  useEffect(() => {
    if (phase.index === lastPhase.current) return
    lastPhase.current = phase.index
    const context = audio.current
    if (!sound || !context || phase.index === 0) return
    const oscillator = context.createOscillator()
    const gain = context.createGain()
    oscillator.frequency.value = phase.type === 'work' ? 990 : 620
    gain.gain.setValueAtTime(0.2, context.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.35)
    oscillator.connect(gain).connect(context.destination)
    oscillator.start()
    oscillator.stop(context.currentTime + 0.35)
  }, [phase.index, phase.type, sound])

  useEffect(() => () => void audio.current?.close(), [])

  const reset = (nextPreset = preset) => {
    setPreset(nextPreset)
    setStarted(false)
    setElapsed(0)
    lastPhase.current = 0
  }

  const toggle = () => {
    // Browsers only allow audio to start from a user action.
    if (!audio.current && window.AudioContext) audio.current = new AudioContext()
    audio.current?.resume()
    if (elapsed >= total) {
      setElapsed(0)
      lastPhase.current = 0
      setStarted(true)
    } else {
      setStarted(!started)
    }
  }

  return (
    <section aria-labelledby="timer-title" className="container-x py-24">
      <SectionHeading id="timer-title" eyebrow="Try it now" title="Interval timer" text="The same timer our coaches run on the floor. Pick a format, press play and go." className="mb-12" />

      <Reveal className="grid items-center gap-10 rounded-3xl border border-line bg-panel p-6 md:p-12 lg:grid-cols-2">
        <div>
          <div role="group" aria-label="Timer format" className="space-y-3">
            {presets.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={preset.id === item.id}
                onClick={() => reset(item)}
                className="flex w-full flex-wrap items-center justify-between gap-2 rounded-2xl border border-line p-5 text-left transition-colors hover:border-bone aria-pressed:border-volt aria-pressed:bg-volt aria-pressed:text-ink"
              >
                <span className="display text-2xl">{item.name}</span>
                <span className="text-sm font-bold opacity-75">
                  {clock(item.work)}
                  {item.work < 60 && 's'} work · {clock(item.rest)}
                  {item.rest < 60 && 's'} rest · {item.rounds} rounds
                </span>
              </button>
            ))}
          </div>

          <p className="mt-8 text-xs font-extrabold tracking-widest text-mute uppercase">
            Round {phase.round} of {preset.rounds}
          </p>
          <div className="mt-3 flex gap-1.5" aria-hidden="true">
            {Array.from({ length: preset.rounds }, (_, index) => (
              <span key={index} className={`h-2 flex-1 rounded-full transition-colors ${index < phase.round - 1 || phase.type === 'done' ? 'bg-volt' : index === phase.round - 1 && elapsed > 0 ? 'bg-bone' : 'bg-line'}`} />
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center">
          <div className="relative w-full max-w-[22rem]">
            <svg viewBox="0 0 300 300" className="w-full -rotate-90" aria-hidden="true">
              <circle cx="150" cy="150" r={RADIUS} fill="none" strokeWidth="12" className="stroke-line" />
              <circle
                cx="150"
                cy="150"
                r={RADIUS}
                fill="none"
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={CIRCUMFERENCE}
                strokeDashoffset={CIRCUMFERENCE * (1 - phase.progress)}
                className={`transition-[stroke] duration-300 ${style.stroke}`}
                opacity={phase.progress > 0 ? 1 : 0}
              />
            </svg>
            <div className="absolute inset-0 grid place-content-center text-center">
              <p className={`text-sm font-extrabold tracking-widest uppercase ${style.text}`} aria-live="assertive">
                {style.label}
              </p>
              <p role="timer" className="display text-8xl tabular-nums">
                {clock(Math.ceil(phase.remaining / 1000))}
              </p>
              <p className="text-sm text-mute">Total left {clock(Math.ceil((total - elapsed) / 1000))}</p>
            </div>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <button type="button" onClick={() => reset()} aria-label="Reset timer" className="grid size-14 place-items-center rounded-full border border-line transition-colors hover:border-bone">
              <ResetIcon />
            </button>
            <button type="button" onClick={toggle} aria-label={running ? 'Pause timer' : 'Start timer'} className="grid size-20 place-items-center rounded-full bg-volt text-ink transition-transform hover:scale-110 active:scale-95">
              {running ? <PauseIcon className="size-8" /> : <PlayIcon className="size-8" />}
            </button>
            <button type="button" onClick={() => setSound(!sound)} aria-label={sound ? 'Mute beeps' : 'Unmute beeps'} aria-pressed={!sound} className="grid size-14 place-items-center rounded-full border border-line transition-colors hover:border-bone">
              <SoundIcon muted={!sound} />
            </button>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
