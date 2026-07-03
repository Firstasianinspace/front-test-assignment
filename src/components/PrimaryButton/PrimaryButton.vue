<script setup lang="ts">
import BaseButton from '@/shared/ui/BaseButton/BaseButton.vue'

withDefaults(
  defineProps<{
    disabled?: boolean
    idle?: boolean
    loading?: boolean
    type?: 'button' | 'submit'
  }>(),
  {
    disabled: false,
    idle: false,
    loading: false,
    type: 'button',
  },
)

const emit = defineEmits<{
  click: [event: MouseEvent | KeyboardEvent]
}>()
</script>

<template>
  <BaseButton
    class="primary-button"
    :class="{
      'primary-button--idle': idle,
      'primary-button--loading': loading,
    }"
    :type="type"
    :disabled="disabled || loading"
    @click="emit('click', $event)"
  >
    <slot />
  </BaseButton>
</template>

<style scoped lang="scss">
@keyframes primary-button-breathe {
  0%,
  100% {
    transform: scale(1);
  }

  50% {
    transform: scale($cta-breathe-scale);
  }
}

.primary-button {
  @include flex-center;

  min-height: $touch-target-min;
  padding: 0 $spacing-lg;
  border: 1px solid $color-button-border;
  border-radius: $border-radius-md;
  background-color: $color-button-default;
  box-shadow: -2px 5px 0 1px $color-button-shadow;
  transition:
    background-color $transition-duration ease,
    border-color $transition-duration ease,
    box-shadow $transition-duration ease,
    transform $transition-duration ease;

  @include text-style($text-label);

  color: $color-text-primary;

  &--idle:not([data-pressed]) {
    animation: primary-button-breathe $cta-breathe-duration ease-in-out infinite;
  }

  &[data-pressed] {
    animation: none;
    border-color: $color-button-border-pressed;
    background-color: $color-button-pressed;
    transform: translate3d(0, 1px, 0);
    box-shadow: -2px 5px 0 1px $color-button-shadow-pressed;
  }

  &--loading {
    pointer-events: none;
  }

  @include reduced-motion {
    &--idle:not([data-pressed]) {
      animation: none;
    }
  }
}

</style>
