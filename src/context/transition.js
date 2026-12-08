import { createContext, useContext } from 'react'

// `revealed` is true once the preloader / page curtain has uncovered the page.
export const TransitionContext = createContext({ go: () => {}, revealed: true })

export const usePageTransition = () => useContext(TransitionContext)
