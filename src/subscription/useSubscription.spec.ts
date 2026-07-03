import { describe, expect, it, vi } from 'vitest'
import { effectScope } from 'vue'
import { formatPlanOldPrice, formatPlanPrice, PLANS, useSubscription } from '@/subscription'
import type { SubscribeAdapter } from '@/subscription'

describe('formatPlanPrice', () => {
  it('formats price using plan currency', () => {
    expect(formatPlanPrice(PLANS[0]!)).toBe('$29.99')
    expect(formatPlanPrice(PLANS[1]!)).toBe('$4.99')
  })
})

describe('formatPlanOldPrice', () => {
  it('formats old price when present', () => {
    expect(formatPlanOldPrice(PLANS[1]!)).toBe('$6.99')
  })

  it('returns undefined when plan has no old price', () => {
    expect(formatPlanOldPrice(PLANS[0]!)).toBeUndefined()
  })
})

describe('useSubscription', () => {
  function runWithAdapter(adapter: SubscribeAdapter) {
    const scope = effectScope()
    const state = scope.run(() => useSubscription(adapter))!
    return { scope, state }
  }

  it('defaults to yearly plan', () => {
    const { scope, state } = runWithAdapter({ onSubscribe: vi.fn() })

    expect(state.selectedPlan.value.id).toBe('yearly')
    expect(state.selectedPlan.value.title).toBe('Годовая подписка')

    scope.stop()
  })

  it('selects plan and calls adapter on subscribe', () => {
    const onSubscribe = vi.fn()
    const { scope, state } = runWithAdapter({ onSubscribe })

    state.selectPlan('monthly')
    expect(state.selectedPlan.value.id).toBe('monthly')

    state.subscribe()
    expect(onSubscribe).toHaveBeenCalledWith(
      expect.objectContaining({ id: 'monthly', title: 'Месячная подписка' }),
    )

    scope.stop()
  })

  it('ignores invalid plan id', () => {
    const { scope, state } = runWithAdapter({ onSubscribe: vi.fn() })

    state.selectPlan('invalid')
    expect(state.selectedPlan.value.id).toBe('yearly')

    scope.stop()
  })

  it('ignores re-selecting the current plan', () => {
    const { scope, state } = runWithAdapter({ onSubscribe: vi.fn() })

    state.selectPlan('yearly')
    expect(state.selectedPlan.value.id).toBe('yearly')

    scope.stop()
  })
})
