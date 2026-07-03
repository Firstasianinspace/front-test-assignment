import type { SubscriptionPlan } from './types'

export const PLANS: SubscriptionPlan[] = [
  {
    id: 'yearly',
    title: 'Годовая подписка',
    price: 29.99,
    period: 'year',
    currency: '$',
  },
  {
    id: 'monthly',
    title: 'Месячная подписка',
    price: 4.99,
    oldPrice: 6.99,
    period: 'month',
    currency: '$',
  },
]

export const DEFAULT_PLAN_ID = 'yearly'
