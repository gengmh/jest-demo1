/*
 * @Author: gengmh g06m19h@163.com
 * @Date: 2026-03-09 22:04:49
 * @LastEditors: gengmh g06m19h@163.com
 * @LastEditTime: 2026-03-09 22:12:19
 * @FilePath: /demo1/counter.test.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
/* global describe, it, expect, beforeAll, afterAll, beforeEach, afterEach */
import Counter from './counter';

describe('Counter 构造方法测试用例', () => {
  beforeAll(() => {
    console.log('Counter 构造方法测试用例开始');
  });

  afterAll(() => {
    console.log('Counter 构造方法测试用例结束');
  });
  describe('加法测试分组', () => {
    beforeAll(() => {
      console.log('加法测试分组开始');
    });

    afterAll(() => {
      console.log('加法测试分组结束');
    });

    beforeEach(() => {
      console.log('准备执行加法测试');
    });

    afterEach(() => {
      console.log('加法测试执行完毕');
    });

    it('should initialize with a default value of 0', () => {
      const counter = new Counter();
      expect(counter.value).toBe(0);
    });

    it('should allow adding values to the count', () => {
      const counter = new Counter();
      counter.add(5);
      expect(counter.value).toBe(5);
    });
  });

  describe('减法测试分组', () => {
    beforeAll(() => {
      console.log('减法测试分组开始');
    });

    afterAll(() => {
      console.log('减法测试分组结束');
    });

    beforeEach(() => {
      console.log('准备执行减法测试');
    });

    afterEach(() => {
      console.log('减法测试执行完毕');
    });

    it('should allow subtracting values from the count', () => {
      const counter = new Counter(10);
      counter.subtract(3);
      expect(counter.value).toBe(7);
    });

    it('should handle negative results', () => {
      const counter = new Counter(2);
      counter.subtract(5);
      expect(counter.value).toBe(-3);
    });
  });
});
