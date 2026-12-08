import { comparison, plans } from '../../data/content'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import { CheckIcon } from '../ui/icons'

function Cell({ value }) {
  if (value === true) {
    return (
      <>
        <CheckIcon className="mx-auto size-5 text-volt" />
        <span className="sr-only">Included</span>
      </>
    )
  }
  if (value === false) {
    return (
      <>
        <span aria-hidden="true" className="text-mute">
          —
        </span>
        <span className="sr-only">Not included</span>
      </>
    )
  }
  return value
}

export default function Compare() {
  return (
    <section aria-labelledby="compare-title" className="container-x py-24">
      <SectionHeading id="compare-title" eyebrow="Side by side" title="Compare plans" className="mb-10" />

      <Reveal className="overflow-x-auto">
        <table className="w-full min-w-[34rem] border-collapse text-center text-sm md:text-base">
          <thead>
            <tr className="border-b border-bone/30">
              <th scope="col" className="py-5 text-left text-xs font-extrabold tracking-widest text-mute uppercase">
                Feature
              </th>
              {plans.map((plan) => (
                <th key={plan.id} scope="col" className={`display w-1/5 py-5 text-2xl font-normal md:text-3xl ${plan.featured ? 'text-volt' : ''}`}>
                  {plan.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {comparison.map(([feature, ...cells]) => (
              <tr key={feature} className="border-b border-line transition-colors hover:bg-panel">
                <th scope="row" className="py-5 pr-4 text-left font-bold">
                  {feature}
                </th>
                {cells.map((value, index) => (
                  <td key={plans[index].id} className="px-2 py-5">
                    <Cell value={value} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </Reveal>
    </section>
  )
}
