<script setup lang="ts">
defineProps<{
  features: readonly string[]
}>()
</script>

<template>
  <ul class="feature-list" role="list">
    <li
      v-for="feature in features"
      :key="feature"
      class="feature-list__item"
    >
      <span class="feature-list__bullet" aria-hidden="true" />
      <span class="feature-list__text">{{ feature }}</span>
    </li>
  </ul>
</template>

<style scoped lang="scss">
.feature-list {
  @include flex-column;

  gap: $spacing-md;
  margin: 0;
  padding: 0;
  list-style: none;
}

.feature-list__item {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
}

.feature-list__bullet {
  flex-shrink: 0;
  width: 0.875rem;
  height: 0.875rem;
  border-radius: $border-radius-pill;
  background-color: $color-bullet;
}

.feature-list__text {
  @include text-style($text-caption);

  color: $color-text-primary;
}

</style>
