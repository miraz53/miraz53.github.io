import { useEffect, useRef, useState } from 'react'

/**
 * Tracks whether the user has scrolled past a threshold (for sticky header state).
 */
export function useScrolled(threshold = 12) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const y = Math.max(
        window.scrollY || 0,
        document.documentElement.scrollTop || 0,
        document.body.scrollTop || 0
      )
      setScrolled(y > threshold)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    document.body.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      document.body.removeEventListener('scroll', onScroll)
    }
  }, [threshold])

  return scrolled
}

/**
 * Animates a verified numerical statistic when scrolled into view,
 * immediately snapping to the target value when prefers-reduced-motion is active.
 */
export function useAnimatedCounter(targetValue, duration = 900) {
  const [displayValue, setDisplayValue] = useState(0)
  const [hasAnimated, setHasAnimated] = useState(false)
  const elementRef = useRef(null)

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) {
      setDisplayValue(targetValue)
      setHasAnimated(true)
      return
    }

    const node = elementRef.current
    if (!node || hasAnimated) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setHasAnimated(true)
        const start = performance.now()

        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1)
          const eased = 1 - Math.pow(1 - progress, 3)
          setDisplayValue(Math.round(targetValue * eased))
          if (progress < 1) {
            requestAnimationFrame(tick)
          } else {
            setDisplayValue(targetValue)
          }
        }

        requestAnimationFrame(tick)
        observer.disconnect()
      },
      { threshold: 0.25 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [targetValue, duration, hasAnimated])

  return { displayValue, elementRef }
}
