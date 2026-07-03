import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import SubscriptionOption from '@/components/SubscriptionOption/SubscriptionOption.vue'
import { PLANS } from '@/subscription'

describe('SubscriptionOption', () => {
  it('renders title and price', () => {
    const wrapper = mount(SubscriptionOption, {
      props: {
        plan: PLANS[1]!,
        selected: false,
      },
    })

    expect(wrapper.text()).toContain('Месячная подписка')
    expect(wrapper.text()).toContain('$4.99')
  })

  it('renders old price when plan has one', () => {
    const wrapper = mount(SubscriptionOption, {
      props: {
        plan: PLANS[1]!,
        selected: false,
      },
    })

    expect(wrapper.find('.subscription-option__old-price').exists()).toBe(true)
    expect(wrapper.text()).toContain('$4.99')
  })

  it('does not render old price when plan has none', () => {
    const wrapper = mount(SubscriptionOption, {
      props: {
        plan: PLANS[0]!,
        selected: false,
      },
    })

    expect(wrapper.find('.subscription-option__old-price').exists()).toBe(false)
    expect(wrapper.text()).toContain('$29.99')
  })

  it('emits select on click', async () => {
    const wrapper = mount(SubscriptionOption, {
      props: {
        plan: PLANS[1]!,
        selected: false,
      },
    })

    await wrapper.find('button').trigger('click')

    expect(wrapper.emitted('select')).toHaveLength(1)
  })

  it('sets aria-pressed based on selected state', () => {
    const wrapper = mount(SubscriptionOption, {
      props: {
        plan: PLANS[0]!,
        selected: true,
      },
    })

    expect(wrapper.find('button').attributes('aria-pressed')).toBe('true')
  })

  it('includes old price in accessible label when present', () => {
    const wrapper = mount(SubscriptionOption, {
      props: {
        plan: PLANS[1]!,
        selected: false,
      },
    })

    expect(wrapper.find('button').attributes('aria-label')).toBe(
      'Месячная подписка, $4.99, $6.99',
    )
  })

  it('omits old price from accessible label when absent', () => {
    const wrapper = mount(SubscriptionOption, {
      props: {
        plan: PLANS[0]!,
        selected: false,
      },
    })

    expect(wrapper.find('button').attributes('aria-label')).toBe(
      'Годовая подписка, $29.99',
    )
  })
})
