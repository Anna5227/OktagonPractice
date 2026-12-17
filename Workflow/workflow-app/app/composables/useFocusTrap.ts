export function useFocusTrap(container: Ref<HTMLElement | null>, active: Ref<boolean>) {
  let previouslyFocused: HTMLElement | null = null

  function getFocusable(): HTMLElement[] {
    if (!container.value) return []
    const sel = 'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
    return Array.from(container.value.querySelectorAll<HTMLElement>(sel))
  }

  function onKeydown(e: KeyboardEvent) {
    if (!active.value) return
    if (e.key !== 'Tab') return
    const nodes = getFocusable()
    if (nodes.length === 0) return
    const first = nodes[0]!
    const last = nodes[nodes.length - 1]!
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }

  watch(active, (v) => {
    if (v) {
      previouslyFocused = document.activeElement as HTMLElement
      nextTick(() => getFocusable()[0]?.focus())
      document.addEventListener('keydown', onKeydown)
    } else {
      document.removeEventListener('keydown', onKeydown)
      previouslyFocused?.focus()
    }
  })

  onBeforeUnmount(() => document.removeEventListener('keydown', onKeydown))
}