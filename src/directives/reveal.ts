import type { Directive } from 'vue'

let observer: IntersectionObserver | undefined

export const vReveal: Directive<HTMLElement, number> = {
  mounted(element, binding) {
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      element.classList.add('is-revealed')
      return
    }

    if (typeof binding.value === 'number' && Number.isFinite(binding.value) && binding.value > 0) {
      element.style.setProperty('--reveal-delay', `${Math.min(binding.value, 350)}ms`)
    }

    element.classList.add('reveal-on-scroll')
    observer ??= new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed')
            currentObserver.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' },
    )
    observer.observe(element)
  },
  unmounted(element) {
    observer?.unobserve(element)
  },
}
