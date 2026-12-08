// Register GSAP plugins once here, then import GSAP from this file everywhere.
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { Draggable } from 'gsap/Draggable'
import { Flip } from 'gsap/Flip'
import { InertiaPlugin } from 'gsap/InertiaPlugin'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, Flip, Draggable, InertiaPlugin)

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export { Draggable, Flip, gsap, ScrollTrigger, SplitText, useGSAP }
