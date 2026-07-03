import type { SubscriptionPlan } from './types'

export interface SubscribeAdapter {
  onSubscribe(plan: SubscriptionPlan): void
}

export const alertSubscribeAdapter: SubscribeAdapter = {
  onSubscribe(plan) {
    alert(`Выбрана подписка: ${plan.title}`)
  },
}
