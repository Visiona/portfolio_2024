const form = document.querySelector('.contact-form')
const submitButton = form.querySelector('button[type="submit"]')
const statusMessage = form.querySelector('.form-status')
const captcha = form.querySelector('.g-recaptcha')

// The live reCAPTCHA key only works on the public domain.
function previewForm() {
  captcha.hidden = true
  statusMessage.textContent = 'Local preview. You can check the fields without sending a message.'
  submitButton.textContent = 'Check form'
  form.addEventListener('submit', (event) => {
    event.preventDefault()
    statusMessage.textContent = 'The fields are valid. No message was sent.'
  })
}

function enableVerification() {
  let captchaRequested = false
  if (captcha.clientWidth < 304) captcha.dataset.size = 'compact'

  function showError() {
    captcha.hidden = true
    statusMessage.textContent = 'Verification could not load. Please refresh the page or contact me on LinkedIn.'
  }

  function loadCaptcha() {
    if (captchaRequested) return
    captchaRequested = true
    observer?.disconnect()
    form.removeEventListener('focusin', loadCaptcha)
    form.removeEventListener('pointerenter', loadCaptcha)

    const script = document.createElement('script')
    script.src = 'https://www.google.com/recaptcha/api.js'
    script.addEventListener('error', showError)
    document.head.append(script)
  }

  // Load verification as the form approaches the viewport or receives focus.
  let observer
  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) loadCaptcha()
    }, { rootMargin: '500px 0px' })
    observer.observe(form)
  }
  form.addEventListener('focusin', loadCaptcha)
  form.addEventListener('pointerenter', loadCaptcha)

  form.addEventListener('submit', (event) => {
    if (new FormData(form).get('g-recaptcha-response')) return

    event.preventDefault()
    if (captcha.hidden) return showError()
    statusMessage.textContent = 'Please complete verification before sending your message. If it is unavailable, contact me on LinkedIn.'
    captcha.querySelector('iframe')?.focus()
  })
}

if (['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)) {
  previewForm()
} else {
  enableVerification()
}

submitButton.disabled = false
