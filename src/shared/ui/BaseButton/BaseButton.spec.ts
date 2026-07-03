import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import BaseButton from './BaseButton.vue'

describe('BaseButton', () => {
  it('emits click on pointer click when enabled', async () => {
    const wrapper = mount(BaseButton, {
      slots: { default: 'Click' },
    })

    await wrapper.find('button').trigger('click')

    expect(wrapper.emitted('click')).toHaveLength(1)
  })

  it('does not emit click when disabled', async () => {
    const wrapper = mount(BaseButton, {
      props: { disabled: true },
      slots: { default: 'Click' },
    })

    await wrapper.find('button').trigger('click')

    expect(wrapper.emitted('click')).toBeUndefined()
  })

  it('sets data-pressed on pointer down and clears on pointer up', async () => {
    const wrapper = mount(BaseButton, {
      slots: { default: 'Click' },
    })
    const button = wrapper.find('button')

    expect(button.attributes('data-pressed')).toBeUndefined()

    await button.trigger('pointerdown')
    expect(button.attributes('data-pressed')).toBe('true')

    await button.trigger('pointerup')
    expect(button.attributes('data-pressed')).toBeUndefined()
  })

  it('clears data-pressed on pointer cancel', async () => {
    const wrapper = mount(BaseButton, {
      slots: { default: 'Click' },
    })
    const button = wrapper.find('button')

    await button.trigger('pointerdown')
    await button.trigger('pointercancel')

    expect(button.attributes('data-pressed')).toBeUndefined()
  })

  it('does not set data-pressed when disabled', async () => {
    const wrapper = mount(BaseButton, {
      props: { disabled: true },
      slots: { default: 'Click' },
    })

    await wrapper.find('button').trigger('pointerdown')

    expect(wrapper.find('button').attributes('data-pressed')).toBeUndefined()
  })

  it('emits click on Enter keydown', async () => {
    const wrapper = mount(BaseButton, {
      slots: { default: 'Click' },
    })

    await wrapper.find('button').trigger('keydown', { key: 'Enter' })

    expect(wrapper.emitted('click')).toHaveLength(1)
  })

  it('emits click and sets data-pressed on Space keydown, clears on keyup', async () => {
    const wrapper = mount(BaseButton, {
      slots: { default: 'Click' },
    })
    const button = wrapper.find('button')

    await button.trigger('keydown', { key: ' ' })

    expect(wrapper.emitted('click')).toHaveLength(1)
    expect(button.attributes('data-pressed')).toBe('true')

    await button.trigger('keyup', { key: ' ' })

    expect(button.attributes('data-pressed')).toBeUndefined()
  })

  it('does not emit click on keydown when disabled', async () => {
    const wrapper = mount(BaseButton, {
      props: { disabled: true },
      slots: { default: 'Click' },
    })

    await wrapper.find('button').trigger('keydown', { key: 'Enter' })

    expect(wrapper.emitted('click')).toBeUndefined()
  })

  it('passes through aria attributes', () => {
    const wrapper = mount(BaseButton, {
      attrs: {
        'aria-pressed': true,
      },
      props: {
        ariaLabel: 'Subscribe',
      },
      slots: { default: 'Click' },
    })
    const button = wrapper.find('button')

    expect(button.attributes('aria-label')).toBe('Subscribe')
    expect(button.attributes('aria-pressed')).toBe('true')
    expect(button.attributes('aria-selected')).toBeUndefined()
  })

  it('omits aria-pressed when not provided', () => {
    const wrapper = mount(BaseButton, {
      slots: { default: 'Click' },
    })
    const button = wrapper.find('button')

    expect(button.element.outerHTML).not.toContain('aria-pressed')
    expect(button.element.outerHTML).not.toContain('aria-selected')
  })

  it('forwards fallthrough class to the root button', () => {
    const wrapper = mount(BaseButton, {
      attrs: {
        class: 'subscription-option subscription-option--selected',
      },
      slots: { default: 'Plan' },
    })
    const button = wrapper.find('button')

    expect(button.classes()).toContain('base-button')
    expect(button.classes()).toContain('subscription-option')
    expect(button.classes()).toContain('subscription-option--selected')
  })

  it('applies disabled class and attribute', () => {
    const wrapper = mount(BaseButton, {
      props: { disabled: true },
      slots: { default: 'Click' },
    })
    const button = wrapper.find('button')

    expect(button.attributes('disabled')).toBeDefined()
    expect(button.classes()).toContain('base-button--disabled')
  })
})
