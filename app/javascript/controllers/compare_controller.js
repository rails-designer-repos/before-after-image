import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["before", "after", "slider"]

  connect() {
    this.element.addEventListener("pointerdown", this.#pointerDown)
  }

  disconnect() {
    this.element.removeEventListener("pointerdown", this.#pointerDown)

    document.removeEventListener("pointermove", this.#pointerMove)
    document.removeEventListener("pointerup", this.#pointerUp)
  }

  // private

  #pointerDown = (event) => {
    if (event.target !== this.sliderTarget) return

    event.preventDefault()

    document.addEventListener("pointermove", this.#pointerMove)
    document.addEventListener("pointerup", this.#pointerUp)
  }

  #pointerMove = (event) => {
    const rectangle = this.element.getBoundingClientRect()
    const x = Math.max(0, Math.min(rectangle.width, event.clientX - rectangle.left))

    this.#position = x / rectangle.width
  }

  #pointerUp = () => {
    document.removeEventListener("pointermove", this.#pointerMove)
    document.removeEventListener("pointerup", this.#pointerUp)
  }

  get #position() {
    return this.positionValue || 0.5
  }

  set #position(value) {
    this.positionValue = value
    this.sliderTarget.style.left = `${value * 100}%`
    this.afterTarget.style.clipPath = `inset(0 0 0 ${value * 100}%)`
  }
}
