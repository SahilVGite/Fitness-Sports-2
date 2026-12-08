import Reveal from './Reveal'
import SplitHeading from './SplitHeading'

export default function SectionHeading({ eyebrow, title, text, id, className = '' }) {
  return (
    <div className={`flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between ${className}`}>
      <div>
        <p className="eyebrow mb-4">{eyebrow}</p>
        <SplitHeading id={id} className="text-[clamp(2.75rem,7vw,6rem)]">
          {title}
        </SplitHeading>
      </div>
      {text && (
        <Reveal className="max-w-sm leading-relaxed text-mute">
          <p>{text}</p>
        </Reveal>
      )}
    </div>
  )
}
