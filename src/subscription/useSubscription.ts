import { shallowRef } from 'vue'
import { formatPlanPrice } from './formatPlanPrice'
import { DEFAULT_PLAN_ID, PLANS } from './plans'
import { alertSubscribeAdapter, type SubscribeAdapter } from './subscribeAdapter'
import type { SubscriptionPlan } from './types'

function findPlan(planId: string): SubscriptionPlan | undefined {
  return PLANS.find((plan) => plan.id === planId)
}

export function useSubscription(adapter: SubscribeAdapter = alertSubscribeAdapter) {
  const selectedPlan = shallowRef<SubscriptionPlan>(
    findPlan(DEFAULT_PLAN_ID) ?? PLANS[0]!,
  )

  function selectPlan(planId: string) {
    const plan = findPlan(planId)

    if (plan && plan.id !== selectedPlan.value.id) {
      selectedPlan.value = plan
    }
  }

  function subscribe() {
    adapter.onSubscribe(selectedPlan.value)
  }

  return {
    plans: PLANS,
    selectedPlan,
    selectPlan,
    subscribe,
    formatPlanPrice,
  }
}
