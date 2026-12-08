import { ArrowIcon } from './icons'
import Magnetic from './Magnetic'
import TransitionLink from './TransitionLink'

const variants = {
  volt: { base: 'bg-volt text-ink', fill: 'bg-bone' },
  ghost: { base: 'border border-bone/30 text-bone hover:border-bone hover:text-ink', fill: 'bg-bone' },
  ink: { base: 'bg-ink text-bone hover:text-ink', fill: 'bg-volt' },
}

export default function Button({ to, variant = 'volt', magnetic = true, className = '', children, ...props }) {
  const Tag = to ? TransitionLink : 'button'
  const { base, fill } = variants[variant]

  const button = (
    <Tag
      {...(to ? { to } : { type: 'button' })}
      {...props}
      className={`group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full px-7 py-4 text-sm font-extrabold tracking-wider uppercase transition-colors duration-500 ${base} ${className}`}
    >
      <span aria-hidden="true" className={`absolute inset-0 translate-y-[101%] rounded-full transition-transform duration-500 group-hover:translate-y-0 ${fill}`} />
      <span className="relative">{children}</span>
      <ArrowIcon className="relative size-4 transition-transform duration-500 group-hover:-rotate-45" />
    </Tag>
  )

  return magnetic ? <Magnetic>{button}</Magnetic> : button
}
