/*
 * @Author: gengmh g06m19h@163.com
 * @Date: 2026-03-14 16:03:59
 * @LastEditors: gengmh g06m19h@163.com
 * @LastEditTime: 2026-03-14 16:34:54
 * @FilePath: /jest-demo1/demo.test.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
jest.mock('./utils') 
import Util from "./utils";
import demoFunc from "./demo";



test('demoFunc', () => {
    demoFunc()
    expect(Util).toHaveBeenCalled()
    expect(Util.mock.instances[0].init).toHaveBeenCalled()
    expect(Util.mock.instances[0].a).toHaveBeenCalled()
    expect(Util.mock.instances[0].b).toHaveBeenCalled()
})  