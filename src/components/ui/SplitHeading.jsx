import { useRef } from 'react'
import { gsap, reducedMotion, SplitText, useGSAP } from '../../lib/gsap'

/** A heading whose words rise into view line by line. */
export default function SplitHeading({ as: Tag = 'h2', children, className = '', ...props }) {
  const ref = useRef(null)

  useGSAP(
    () => {
      if (reducedMotion()) return
      SplitText.create(ref.current, {
        type: 'lines, words',
        linesClass: 'split-line',
        mask: 'lines',
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.words, {
            yPercent: 115,
            duration: 0.9,
            ease: 'power4.out',
            stagger: 0.05,
            scrollTrigger: { trigger: ref.current, start: 'top 88%', once: true },
          }),
      })
    },
    { scope: ref },
  )

  return (
    <Tag ref={ref} className={`display ${className}`} {...props}>
      {children}
    </Tag>
  )
}
