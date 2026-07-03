export type SubscriptionPeriod = 'month' | 'year'

export interface SubscriptionPlan {
  id: string
  title: string
  price: number
  oldPrice?: number
  period: SubscriptionPeriod
  currency: '$'
}
