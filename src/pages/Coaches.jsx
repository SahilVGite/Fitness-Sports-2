import CoachGrid from '../components/coaches/CoachGrid'
import Gallery from '../components/coaches/Gallery'
import Timeline from '../components/coaches/Timeline'
import ValuePanels from '../components/coaches/ValuePanels'
import CtaBand from '../components/ui/CtaBand'
import Marquee from '../components/ui/Marquee'
import PageHero from '../components/ui/PageHero'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function Coaches() {
  useDocumentTitle('Coaches')

  return (
    <>
      <PageHero
        eyebrow="Coaches & club"
        lines={['People before', 'programs']}
        text="Great equipment is easy to buy. Coaches who learn your name, your history and your bad habits are not."
        photo="hero-coaches"
        alt="A coach guiding a member through push-ups"
      />
      <CoachGrid />
      <Marquee items={['Show up', 'Work hard', 'Lift each other']} className="border-y border-line py-5 text-5xl text-outline md:text-7xl" />
      <ValuePanels />
      <Timeline />
      <Gallery />
      <CtaBand title="Come meet the team" action="Book a visit" />
    </>
  )
}
