/*
 * @Author: gengmh g06m19h@163.com
 * @Date: 2026-03-15 21:17:18
 * @LastEditors: gengmh g06m19h@163.com
 * @LastEditTime: 2026-03-15 21:54:06
 * @FilePath: /demo2/tests/unit/HelloWorld.test.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { shallowMount } from '@vue/test-utils'
import HelloWorld from '@/components/HelloWorld.vue'

describe('HelloWorld.vue', () => {
   it('组件渲染正常', () => {
    const wrapper = shallowMount(HelloWorld, {
      propsData: { msg: 'dell lee' }
    })
    console.log(11111,wrapper.html())
    expect(wrapper).toMatchSnapshot()
  })
})
