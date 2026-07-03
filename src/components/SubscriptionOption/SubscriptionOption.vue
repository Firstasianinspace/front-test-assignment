<script setup lang="ts">
import { computed } from 'vue'
import BaseButton from '@/shared/ui/BaseButton/BaseButton.vue'
import { formatPlanOldPrice, formatPlanPrice } from '@/subscription'
import type { SubscriptionPlan } from '@/subscription'

const props = defineProps<{
  plan: SubscriptionPlan
  selected: boolean
}>()

const emit = defineEmits<{
  select: []
}>()

const price = computed(() => formatPlanPrice(props.plan))
const oldPrice = computed(() => formatPlanOldPrice(props.plan))

const accessibleLabel = computed(() => {
  const parts = [props.plan.title, price.value]

  if (oldPrice.value) {
    parts.push(oldPrice.value)
  }

  return parts.join(', ')
})

function handleSelect() {
  emit('select')
}
</script>

<template>
  <BaseButton
    class="subscription-option"
    :class="{ 'subscription-option--selected': selected }"
    :aria-label="accessibleLabel"
    :aria-pressed="selected"
    @click="handleSelect"
  >
    <span class="subscription-option__title">{{ plan.title }}</span>
    <span class="subscription-option__prices">
      <span class="subscription-option__price">{{ price }}</span>
      <span v-if="oldPrice" class="subscription-option__old-price">{{ oldPrice }}</span>
    </span>
  </BaseButton>
</template>

<style scoped lang="scss">
@keyframes subscription-option-price-pop {
  0% {
    transform: scale(1);
  }

  40% {
    transform: scale(1.12);
  }

  100% {
    transform: scale(1);
  }
}

.subscription-option {
  @include flex-between;

  gap: $spacing-md;
  min-height: $touch-target-min;
  padding: $option-padding;
  border: 1px solid $color-option-border;
  border-radius: $border-radius-md;
  background-color: $color-bg-option;
  color: $color-text-primary;
  transition:
    background-color $transition-duration-selection ease,
    border-color $transition-duration-selection ease,
    transform $transition-duration-selection ease,
    box-shadow $transition-duration-selection ease;

  &--selected:not([data-pressed]) {
    border-color: $color-option-border-selected;
    background-color: $color-bg-option-selected;
    box-shadow: 0 4px 16px $color-option-shadow-selected;
    transform: scale($option-scale-selected);
  }

  &--selected[data-pressed] {
    transform: scale($option-scale-selected) translate3d(0, 1px, 0);
  }

  &[data-pressed] {
    border-color: $color-option-border-pressed;
    background-color: $color-bg-option-pressed;
    transform: translate3d(0, 1px, 0);
  }

  @include reduced-motion {
    transition: none;

    &--selected:not([data-pressed]) {
      transform: none;
    }

    &--selected[data-pressed] {
      transform: translate3d(0, 1px, 0);
    }
  }
}

.subscription-option__title,
.subscription-option__price {
  @include text-style($text-label);
}

.subscription-option__title {
  flex: 1;
  min-width: 0;
  text-align: left;

  @include truncate;
}

.subscription-option__prices {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  gap: $spacing-sm;
}

.subscription-option__old-price {
  @include text-style($text-price-old);

  color: $color-price-old;
  text-decoration: line-through;
}

.subscription-option__price {
  display: inline-block;
  flex-shrink: 0;
}

.subscription-option--selected .subscription-option__price {
  animation: subscription-option-price-pop 0.35s ease;
}

@include reduced-motion {
  .subscription-option--selected .subscription-option__price {
    animation: none;
  }
}

</style>
