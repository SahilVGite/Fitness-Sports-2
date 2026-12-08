import Button from '../components/ui/Button'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function NotFound() {
  useDocumentTitle('Page not found')

  return (
    <section className="container-x grid min-h-svh place-content-center justify-items-center py-32 text-center">
      <p className="display text-[clamp(8rem,30vw,22rem)] text-volt">404</p>
      <h1 className="display text-4xl md:text-6xl">Missed rep</h1>
      <p className="mt-4 mb-8 text-mute">That page isn’t on the timetable.</p>
      <Button to="/">Back to home</Button>
    </section>
  )
}
