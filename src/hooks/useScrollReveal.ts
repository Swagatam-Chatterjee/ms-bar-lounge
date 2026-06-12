import { useEffect, useRef } from 'react'
import gsap from 'gsap'

interface ScrollRevealOptions {
  y?: number
  duration?: number
  delay?: number
  stagger?: number
  threshold?: number
  ease?: string
}

export function useScrollReveal<T extends HTMLElement>(
  options: ScrollRevealOptions = {}
) {
  const ref = useRef<T>(null)
  const {
    y = 40,
    duration = 0.8,
    delay = 0,
    stagger = 0.1,
    threshold = 0.2,
    ease = 'power3.out',
  } = options

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const children = el.querySelectorAll('.reveal-item')
    const targets = children.length > 0 ? children : [el]

    gsap.set(targets, { opacity: 0, y })

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.to(targets, {
              opacity: 1,
              y: 0,
              duration,
              delay,
              stagger,
              ease,
            })
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold }
    )

    observer.observe(el)

    return () => {
      observer.disconnect()
    }
  }, [y, duration, delay, stagger, threshold, ease])

  return ref
}
