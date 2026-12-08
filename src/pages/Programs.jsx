import { useState } from 'react'
import IntervalTimer from '../components/programs/IntervalTimer'
import ProgramDrawer from '../components/programs/ProgramDrawer'
import ProgramFinder from '../components/programs/ProgramFinder'
import ProgramGrid from '../components/programs/ProgramGrid'
import Schedule from '../components/programs/Schedule'
import CtaBand from '../components/ui/CtaBand'
import Marquee from '../components/ui/Marquee'
import PageHero from '../components/ui/PageHero'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function Programs() {
  useDocumentTitle('Programs')
  const [selected, setSelected] = useState(null)

  return (
    <>
      <PageHero
        eyebrow="Programs"
        lines={['Train with', 'purpose']}
        text="Nine coached programs across strength, conditioning, mobility and sport. Every one scales to you."
        photo="hero-programs"
        alt="Athlete curling a loaded barbell"
      />
      <Marquee items={['Strength', 'Conditioning', 'Mind & Body', 'Sport']} className="bg-volt py-3 text-3xl text-ink md:text-5xl" />
      <ProgramFinder onView={setSelected} />
      <ProgramGrid onView={setSelected} />
      <IntervalTimer />
      <Schedule onView={setSelected} />
      <CtaBand title="Pick a class. Show up." />
      <ProgramDrawer program={selected} onClose={() => setSelected(null)} />
    </>
  )
}
