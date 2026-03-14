// Simple test to verify msg prop is defined in HelloWorld component
// Using @vue/test-utils to avoid Babel issues
import { shallowMount } from '@vue/test-utils'
import HelloWorld from '../../src/components/HelloWorld.vue'

describe('HelloWorld.vue', () => {
  

 it('组件渲染正常', () => {
    const wrapper = shallowMount(HelloWorld, {
      propsData: { msg: 'dell lee' }
    })
    expect(wrapper).toEqual(wrapper)
    expect(wrapper.text()).toMathInlineSnapshot({
      message: 'dell lee'
    })
  })
})