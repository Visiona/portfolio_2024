const copyrightYear = document.querySelector('[data-copyright-year]')
if (copyrightYear) copyrightYear.textContent = new Date().getFullYear()

// Only track primary links that lead to sections on this page.
const sections = [...document.querySelectorAll('.site-nav a')]
  .map(link => ({ link, section: document.getElementById(link.hash.slice(1)) }))
  .filter(item => item.section)

if (sections.length) {
  let current
  let frame

  function updateCurrentSection() {
    frame = null
    const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1
    const marker = Math.max(100, window.innerHeight * 0.25)
    const active = atBottom
      ? sections.at(-1)
      : sections.find(({ section }) => {
          const bounds = section.getBoundingClientRect()
          return bounds.top <= marker && bounds.bottom > marker
        })

    if (active === current) return
    current?.link.removeAttribute('aria-current')
    active?.link.setAttribute('aria-current', 'location')
    current = active
  }

  function scheduleUpdate() {
    if (!frame) frame = requestAnimationFrame(updateCurrentSection)
  }

  window.addEventListener('scroll', scheduleUpdate, { passive: true })
  window.addEventListener('resize', scheduleUpdate)
  updateCurrentSection()
}

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')

if (!reducedMotion.matches && finePointer.matches) {
  document.querySelectorAll('.magnetic').forEach((element) => {
    let frame

    element.addEventListener('pointermove', (event) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const rect = element.getBoundingClientRect()
        const x = (event.clientX - rect.left - rect.width / 2) * 0.08
        const y = (event.clientY - rect.top - rect.height / 2) * 0.08

        element.style.transform = `translate3d(${x}px, ${y}px, 0)`
      })
    })

    element.addEventListener('pointerleave', () => {
      cancelAnimationFrame(frame)
      element.style.removeProperty('transform')
    })
  })
}
