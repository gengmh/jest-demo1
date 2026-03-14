/*
 * @Author: gengmh g06m19h@163.com
 * @Date: 2026-03-12 21:26:35
 * @LastEditors: gengmh g06m19h@163.com
 * @LastEditTime: 2026-03-12 21:56:24
 * @FilePath: /demo1/timer.test.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import timer  from "./timer";
jest.useFakeTimers();

test('测试定时器------>', () => {
    
    const fn = jest.fn();
    timer(fn);
    // jest.runAllTimers(); // 执行所有定时器
    // jest.runOnlyPendingTimers(); // 只执行当前定时器
    jest.advanceTimersByTime(3000) // 执行定时器，并前进3000毫秒

    expect(fn).toHaveBeenCalledTimes(1);
})