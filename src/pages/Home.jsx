import BodyCalculator from '../components/home/BodyCalculator'
import Disciplines from '../components/home/Disciplines'
import ExpandReveal from '../components/home/ExpandReveal'
import Hero from '../components/home/Hero'
import Manifesto from '../components/home/Manifesto'
import Method from '../components/home/Method'
import SportsList from '../components/home/SportsList'
import Stats from '../components/home/Stats'
import Testimonials from '../components/home/Testimonials'
import CtaBand from '../components/ui/CtaBand'
import Marquee from '../components/ui/Marquee'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function Home() {
  useDocumentTitle()

  return (
    <>
      <Hero />
      <div className="relative z-10 -my-4 -rotate-2 py-8">
        <Marquee items={['Strength', 'Speed', 'Endurance', 'Mobility', 'Power']} className="bg-volt py-4 text-4xl text-ink md:text-6xl" />
        <Marquee items={['Boxing', 'Running', 'Swimming', 'Basketball', 'Yoga']} reverse className="border-b border-line bg-ink py-4 text-4xl text-bone/40 md:text-6xl" />
      </div>
      <Manifesto />
      <ExpandReveal />
      <Disciplines />
      <Stats />
      <Method />
      <SportsList />
      <BodyCalculator />
      <Testimonials />
      <CtaBand />
    </>
  )
}
