const PLAYING = 'is-playing'

/** Restarts a CSS animation by taking its class off and putting it back. */
export function replayAnimation(scene: Element, selector: string): void {
  scene.querySelectorAll(selector).forEach((element) => {
    element.classList.remove(PLAYING)
    // Reading the box makes the browser notice that the class was gone.
    element.getBoundingClientRect()
    element.classList.add(PLAYING)
  })
}
