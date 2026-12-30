const viewer = document.querySelector('.image-viewer')

if (viewer && typeof viewer.showModal === 'function') {
  const panel = viewer.querySelector('.viewer-scroll')
  const zoomIn = viewer.querySelector('[data-zoom-in]')
  const zoomOut = viewer.querySelector('[data-zoom-out]')
  const output = viewer.querySelector('output')
  const detail = new Image()
  let zoom = 100

  function setZoom(value) {
    zoom = value
    detail.style.width = zoom + '%'
    output.value = zoom + '%'
    zoomOut.disabled = zoom <= 100
    // Let large diagrams reach their original width even on a narrow phone.
    zoomIn.disabled = zoom >= 400 && detail.clientWidth >= detail.naturalWidth
  }

  viewer.addEventListener('close', () => {
    // A queued close event can arrive after the next image has opened.
    if (!viewer.open) panel.replaceChildren()
  })
  zoomIn.addEventListener('click', () => setZoom(zoom + 50))
  zoomOut.addEventListener('click', () => setZoom(zoom - 50))

  function openImage(image) {
    // Load the original lossless screenshot only when someone asks for detail.
    const fullSrc = image.dataset.fullSrc || image.src.replace(/\.webp$/, '.png')
    detail.onerror = fullSrc === image.src ? null : () => {
      detail.onerror = null
      detail.src = image.src
    }
    detail.src = fullSrc
    detail.alt = image.alt
    detail.classList.toggle('research-chart', image.classList.contains('research-chart'))
    panel.replaceChildren(detail)
    viewer.showModal()
    setZoom(100)
    panel.scrollTo(0, 0)
  }

  // Keep the link to the original usable without JavaScript or dialog support.
  document.querySelectorAll('.original-link').forEach(link => {
    const image = link.querySelector('img')
    image.dataset.fullSrc = link.href
    const button = previewButton(image)
    button.append(...link.childNodes)
    link.replaceWith(button)
  })

  function previewButton(image) {
    const trigger = document.createElement('button')
    trigger.type = 'button'
    trigger.className = 'image-preview'
    trigger.setAttribute('aria-haspopup', 'dialog')
    trigger.setAttribute('aria-label', 'Enlarge image: ' + image.alt)
    trigger.addEventListener('click', () => openImage(image))
    return trigger
  }

  // Older case studies have standalone images instead of links.
  document.querySelectorAll('.design-shot > img, .unslate_co--section img.img-fluid').forEach(image => {
    const trigger = previewButton(image)
    image.replaceWith(trigger)
    const label = document.createElement('span')
    label.className = 'legacy-preview-label'
    label.textContent = 'Enlarge image'
    trigger.append(image, label)
  })
}
