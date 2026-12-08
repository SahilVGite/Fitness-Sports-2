import { usePageTransition } from '../../context/transition'

/** A normal link that plays the page curtain before routing. */
export default function TransitionLink({ to, onClick, children, ...props }) {
  const { go } = usePageTransition()

  const handleClick = (event) => {
    onClick?.(event)
    const modified = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey
    if (event.defaultPrevented || event.button !== 0 || modified) return
    event.preventDefault()
    go(to)
  }

  return (
    <a href={to} onClick={handleClick} {...props}>
      {children}
    </a>
  )
}
