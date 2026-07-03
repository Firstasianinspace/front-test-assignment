import type { SubscriptionPlan } from './types'

export function formatPlanPrice(plan: SubscriptionPlan): string {
  return `${plan.currency}${plan.price.toFixed(2)}`
}

export function formatPlanOldPrice(plan: SubscriptionPlan): string | undefined {
  if (plan.oldPrice === undefined) {
    return undefined
  }

  return `${plan.currency}${plan.oldPrice.toFixed(2)}`
}
