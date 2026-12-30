const navToggle = document.querySelector('[data-nav-toggle]')
const nav = document.querySelector('[data-nav]')

function setNavigation(open) {
  if (!navToggle || !nav) return

  nav.classList.toggle('is-open', open)
  navToggle.classList.toggle('is-open', open)
  navToggle.setAttribute('aria-expanded', String(open))
  navToggle.setAttribute(
    'aria-label',
    open ? 'Close navigation' : 'Open navigation'
  )
}

if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    setNavigation(navToggle.getAttribute('aria-expanded') !== 'true')
  })

  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) setNavigation(false)
  })

  document.addEventListener('click', (event) => {
    if (!event.target.closest('[data-header]')) setNavigation(false)
  })

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
      setNavigation(false)
      navToggle.focus()
    }
  })

  document.addEventListener('focusin', (event) => {
    if (!event.target.closest('[data-header]')) setNavigation(false)
  })

  document.documentElement.classList.add('js')
  window.matchMedia('(min-width: 48rem)').addEventListener('change', (event) => {
    if (event.matches) setNavigation(false)
  })
}
