/*
 * @Author: gengmh g06m19h@163.com
 * @Date: 2026-03-09 22:04:36
 * @LastEditors: gengmh g06m19h@163.com
 * @LastEditTime: 2026-03-09 22:05:42
 * @FilePath: /demo1/counter.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
class Counter {
  constructor(initialValue = 0) {
    this.value = initialValue;
  }

  add(amount = 1) {
    this.value += amount;
    return this.value;
  }

  subtract(amount = 1) {
    this.value -= amount;
    return this.value;
  }
}

// Export for use in other modules
module.exports = Counter;