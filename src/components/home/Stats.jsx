import { stats } from '../../data/content'
import Counter from '../ui/Counter'
import Reveal from '../ui/Reveal'

export default function Stats() {
  return (
    <section aria-label="The club in numbers" className="container-x py-24">
      <Reveal as="ul" stagger={0.12} className="grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <li key={stat.label} className="group border-b border-line py-10 sm:px-6 lg:border-r lg:last:border-r-0">
            <p className="display text-[clamp(4rem,7vw,6.5rem)] transition-colors duration-300 group-hover:text-volt">
              <Counter value={stat.value} suffix={stat.suffix} />
            </p>
            <p className="mt-2 text-sm font-bold tracking-widest text-mute uppercase">{stat.label}</p>
          </li>
        ))}
      </Reveal>
    </section>
  )
}
