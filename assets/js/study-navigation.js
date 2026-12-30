const navigation = document.querySelector('.study-nav')
const toggle = navigation.querySelector('button')
const label = toggle.querySelector('span')
const links = [...navigation.querySelectorAll('#study-links a')]
const sections = links.map(link => document.querySelector(link.hash))
const compact = window.matchMedia('(max-width: 59.999rem)')

function setOpen(open) {
  toggle.setAttribute('aria-expanded', String(open))
  navigation.classList.toggle('is-open', open)
}

function updateLayout() {
  toggle.hidden = !compact.matches
  setOpen(false)
}

toggle.addEventListener('click', () => setOpen(!navigation.classList.contains('is-open')))
navigation.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('is-open')) {
    setOpen(false)
    toggle.focus()
  }
})
navigation.addEventListener('click', event => {
  const link = event.target.closest('#study-links a')
  if (!link) return
  setOpen(false)
  document.querySelector(link.hash).focus({ preventScroll: true })
  scheduleUpdate()
})
function closeOutside(event) {
  if (!navigation.contains(event.target)) setOpen(false)
}
document.addEventListener('focusin', closeOutside)
document.addEventListener('click', closeOutside)
compact.addEventListener('change', updateLayout)
updateLayout()

// Read current positions after a disclosure opens, a font resizes or a deep link loads.
let current
let frame
function markCurrent() {
  frame = null
  const edge = navigation.offsetHeight + 48
  let index = 0
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= edge) index = i
  })
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
    // Short final sections can share the same scroll position.
    const focused = sections.indexOf(document.activeElement)
    index = focused >= 0 && sections[focused].getBoundingClientRect().top >= 0
      ? focused
      : sections.length - 1
  }
  if (links[index] === current) return
  current?.removeAttribute('aria-current')
  current = links[index]
  current.setAttribute('aria-current', 'location')
  label.textContent = current.textContent
}
function scheduleUpdate() {
  if (!frame) frame = requestAnimationFrame(markCurrent)
}
window.addEventListener('scroll', scheduleUpdate, { passive: true })
window.addEventListener('resize', scheduleUpdate)
document.addEventListener('toggle', scheduleUpdate, true)
markCurrent()
