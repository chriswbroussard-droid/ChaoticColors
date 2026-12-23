// Discourage casual copying while keeping navigation and keyboard controls available.
for (const eventName of ['dragstart','contextmenu']) {
  document.addEventListener(eventName, event => {
    if (event.target instanceof HTMLImageElement && event.target.getAttribute('src')?.startsWith('media/')) event.preventDefault()
  })
}
