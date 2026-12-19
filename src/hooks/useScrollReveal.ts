import { useEffect } from 'react'

export function useScrollReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      return
    }

    const elements = document.querySelectorAll<HTMLElement>('[data-scroll-reveal]')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle('is-visible', entry.isIntersecting)
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    )

    document.documentElement.classList.add('has-scroll-reveal')
    elements.forEach((element) => observer.observe(element))

    return () => {
      observer.disconnect()
      document.documentElement.classList.remove('has-scroll-reveal')
    }
  }, [])
}
