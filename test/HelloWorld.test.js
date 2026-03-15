/*
 * @Author: gengmh g06m19h@163.com
 * @Date: 2026-03-15 17:18:42
 * @LastEditors: gengmh g06m19h@163.com
 * @LastEditTime: 2026-03-15 20:48:55
 * @FilePath: /jest-demo1/test/helloWorld.test.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { mount, shallowMount } from '@vue/test-utils'

import HelloWorld from '@/components/HelloWorld.vue';


describe('测试用例是否生效', () => {
    it('测试用例是否生效', () => {

    
    const root = document.createElement('div')

    root.className = 'root'
    document.body.appendChild(root)
    const wrapper = mount(HelloWorld)
    expect(wrapper.exists()).toBe(true)
   
   
    })
})