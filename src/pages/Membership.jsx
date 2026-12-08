import { useState } from 'react'
import Compare from '../components/membership/Compare'
import Faq from '../components/membership/Faq'
import Pricing from '../components/membership/Pricing'
import TrialForm from '../components/membership/TrialForm'
import Marquee from '../components/ui/Marquee'
import PageHero from '../components/ui/PageHero'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { scrollToElement } from '../lib/scroll'

export default function Membership() {
  useDocumentTitle('Membership')
  const [plan, setPlan] = useState('performance')

  const choose = (id) => {
    setPlan(id)
    scrollToElement(document.getElementById('trial'))
  }

  return (
    <>
      <PageHero
        eyebrow="Membership"
        lines={['One club.', 'Your terms']}
        text="Simple plans with coaching built in. Try any of them free for seven days."
        photo="hero-membership"
        alt="Athletes training with battle ropes on a turf lane"
      />
      <Marquee items={['No joining fee', 'Free first week', 'Pause anytime']} className="bg-volt py-3 text-3xl text-ink md:text-5xl" />
      <Pricing onChoose={choose} />
      <Compare />
      <TrialForm plan={plan} onPlanChange={setPlan} />
      <Faq />
    </>
  )
}
