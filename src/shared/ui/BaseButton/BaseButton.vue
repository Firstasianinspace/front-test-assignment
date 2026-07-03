<script setup lang="ts">
import { shallowRef } from 'vue'

const props = withDefaults(
  defineProps<{
    disabled?: boolean
    ariaLabel?: string
    type?: 'button' | 'submit'
  }>(),
  {
    disabled: false,
    type: 'button',
  },
)

const emit = defineEmits<{
  click: [event: MouseEvent | KeyboardEvent]
}>()

const pressed = shallowRef(false)

function setPressed(value: boolean) {
  pressed.value = value
}

function handlePointerDown() {
  if (!props.disabled) {
    setPressed(true)
  }
}

function handlePointerUp() {
  setPressed(false)
}

function handlePointerCancel() {
  setPressed(false)
}

function handleClick(event: MouseEvent) {
  if (!props.disabled) {
    emit('click', event)
  }
}

function handleKeydown(event: KeyboardEvent) {
  if (props.disabled) {
    return
  }

  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()

    if (event.key === ' ') {
      setPressed(true)
    }

    emit('click', event)
  }
}

function handleKeyup(event: KeyboardEvent) {
  if (event.key === ' ') {
    setPressed(false)
  }
}
</script>

<template>
  <button
    :type="type"
    class="base-button"
    :class="{ 'base-button--disabled': disabled }"
    :disabled="disabled"
    :data-pressed="pressed && !disabled ? true : undefined"
    :aria-label="ariaLabel"
    @pointerdown="handlePointerDown"
    @pointerup="handlePointerUp"
    @pointercancel="handlePointerCancel"
    @click="handleClick"
    @keydown="handleKeydown"
    @keyup="handleKeyup"
  >
    <slot />
  </button>
</template>

<style scoped lang="scss">
.base-button {
  @include flex-center;

  width: 100%;
  margin: 0;
  padding: 0;
  border: none;
  font: inherit;
  color: inherit;
  text-align: inherit;
  background: transparent;
  cursor: pointer;
  contain: layout style;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition:
    transform 0.15s,
    opacity 0.15s,
    background-color 0.15s;

  @include focus-ring;

  &--disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }
}
</style>
