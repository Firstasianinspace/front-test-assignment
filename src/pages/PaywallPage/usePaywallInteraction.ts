import { computed, onMounted, onUnmounted, shallowRef } from 'vue'

export function usePaywallInteraction() {
  const hasInteracted = shallowRef(false)

  function markInteracted() {
    if (hasInteracted.value) {
      return
    }

    hasInteracted.value = true
    removeListeners()
  }

  let removeListeners = () => {}

  onMounted(() => {
    const handler = () => markInteracted()

    document.addEventListener('pointerdown', handler, { capture: true, passive: true })
    document.addEventListener('keydown', handler, { capture: true })

    removeListeners = () => {
      document.removeEventListener('pointerdown', handler, { capture: true })
      document.removeEventListener('keydown', handler, { capture: true })
    }
  })

  onUnmounted(() => {
    removeListeners()
  })

  const isIdle = computed(() => !hasInteracted.value)

  return {
    isIdle,
    markInteracted,
  }
}
