import { days, programs, schedule } from '../data/content'

export const image = (name) => `${import.meta.env.BASE_URL}images/${name}.webp`

export const finePointer = () => window.matchMedia('(pointer: fine)').matches

/** Monday = 0 … Sunday = 6 */
export const todayIndex = (now = new Date()) => (now.getDay() + 6) % 7

export const findProgram = (id) => programs.find((program) => program.id === id)

export function getNextClass(now = new Date()) {
  const today = todayIndex(now)
  const minutes = now.getHours() * 60 + now.getMinutes()

  for (let offset = 0; offset <= 7; offset += 1) {
    const day = (today + offset) % 7
    const next = schedule[day].find(({ time }) => {
      const [h, m] = time.split(':').map(Number)
      return offset > 0 || h * 60 + m > minutes
    })
    if (next) {
      const label = offset === 0 ? 'Today' : offset === 1 ? 'Tomorrow' : days[day]
      return { ...next, label, program: findProgram(next.programId) }
    }
  }
  return null
}

/** Stores the pointer position on an element for the `.spotlight` effect. */
export function trackSpotlight(event) {
  const rect = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`)
  event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`)
}
