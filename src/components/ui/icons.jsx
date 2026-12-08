function Icon({ children, className = 'size-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {children}
    </svg>
  )
}

export const ArrowIcon = (props) => (
  <Icon {...props}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Icon>
)

export const CheckIcon = (props) => (
  <Icon {...props}>
    <path d="M4 12.5l5 5L20 6.5" />
  </Icon>
)

export const CloseIcon = (props) => (
  <Icon {...props}>
    <path d="M6 6l12 12M18 6L6 18" />
  </Icon>
)

export const PlusIcon = (props) => (
  <Icon {...props}>
    <path d="M12 5v14M5 12h14" />
  </Icon>
)

export const PlayIcon = (props) => (
  <Icon {...props}>
    <path d="M7 5l12 7-12 7z" fill="currentColor" />
  </Icon>
)

export const PauseIcon = (props) => (
  <Icon {...props}>
    <path d="M8 5v14M16 5v14" strokeWidth="4" />
  </Icon>
)

export const ResetIcon = (props) => (
  <Icon {...props}>
    <path d="M4 5v5h5M5 10a7.5 7.5 0 1 1 .5 6" />
  </Icon>
)

export const SoundIcon = ({ muted, ...props }) => (
  <Icon {...props}>
    <path d="M4 9v6h4l5 4V5L8 9z" />
    {muted ? <path d="M17 9l5 6M22 9l-5 6" /> : <path d="M17 9a4.5 4.5 0 0 1 0 6M20 6.5a8.5 8.5 0 0 1 0 11" />}
  </Icon>
)
