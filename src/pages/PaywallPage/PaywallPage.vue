<script setup lang="ts">
import FeatureList from '@/components/FeatureList/FeatureList.vue'
import PrimaryButton from '@/components/PrimaryButton/PrimaryButton.vue'
import SubscriptionOption from '@/components/SubscriptionOption/SubscriptionOption.vue'
import { PAYWALL_COPY, SUBSCRIPTION_FEATURES } from '@/constants/paywall'
import { useSubscription } from '@/subscription'
import { usePaywallInteraction } from './usePaywallInteraction'

const { plans, selectedPlan, selectPlan, subscribe } = useSubscription()
const { isIdle } = usePaywallInteraction()
</script>

<template>
  <main class="paywall-page">
    <div class="paywall-page__container">
      <section class="paywall-page__brand" aria-label="Бренд и преимущества">
        <h1 class="paywall-page__logo">
          <img
            class="paywall-page__logo-image"
            src="/logo.svg"
            alt="Amaya"
            width="128"
            height="35"
            decoding="async"
          />
        </h1>

        <div class="paywall-page__features">
          <FeatureList :features="SUBSCRIPTION_FEATURES" />
        </div>
      </section>

      <section class="paywall-page__offer" aria-label="Предложение подписки">
        <header class="paywall-page__heading">
          <h2 class="paywall-title">{{ PAYWALL_COPY.title }}</h2>
          <p class="paywall-page__subtitle">{{ PAYWALL_COPY.subtitle }}</p>
        </header>

        <div
          class="paywall-page__plans-list"
          role="radiogroup"
          aria-label="Выбор подписки"
        >
          <SubscriptionOption
            v-for="plan in plans"
            :key="plan.id"
            :plan="plan"
            :selected="plan.id === selectedPlan.id"
            @select="selectPlan(plan.id)"
          />
        </div>
      </section>

      <footer class="paywall-page__footer">
        <PrimaryButton :idle="isIdle" @click="subscribe">
          {{ PAYWALL_COPY.subscribeButton }}
        </PrimaryButton>

        <p class="paywall-page__cancel-text">
          {{ PAYWALL_COPY.cancelAnytime }}
        </p>
      </footer>

      <nav class="paywall-page__links" aria-label="Дополнительные действия">
        <button type="button" class="footer-link">
          {{ PAYWALL_COPY.policyLink }}
        </button>
        <button type="button" class="footer-link">
          {{ PAYWALL_COPY.restorePurchasesLink }}
        </button>
      </nav>
    </div>
  </main>
</template>

<style scoped lang="scss">
@keyframes paywall-page-enter {
  from {
    opacity: 0;
    transform: translate3d(0, $entrance-offset, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

.paywall-page__logo {
  @include paywall-enter(1);
}

.paywall-page__features {
  @include paywall-enter(2);

  width: 100%;
  padding: $features-padding-y $features-padding-x;
  border: 1px solid $color-features-border;
  border-radius: $border-radius-md;
  background-color: $color-bg-features;
}

.paywall-page__heading {
  @include paywall-enter(3);
}

.paywall-page__plans-list {
  @include paywall-enter(4);
}

.paywall-title {
  margin: 0;

  @include text-style($text-title);
}

.paywall-page__subtitle {
  margin: 0;

  @include text-style($text-body);
}

.paywall-page__footer {
  @include paywall-enter(5);
  @include flex-column;

  align-items: center;
  gap: $footer-internal-gap;
  padding-top: $footer-padding-top;
}

.paywall-page__cancel-text {
  margin: 0;

  @include text-style($text-caption);

  text-align: center;
}

.paywall-page__links {
  @include flex-center;

  gap: $page-section-gap;
}

.footer-link {
  padding: $spacing-xs 0;
  border: none;
  background: none;

  @include text-style($text-caption-secondary);

  color: $color-link;
  text-decoration: underline;
  text-underline-offset: 2px;
  cursor: pointer;

  @include focus-ring;
}

</style>
