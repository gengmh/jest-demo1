/*
 * @Author: gengmh g06m19h@163.com
 * @Date: 2026-03-09 22:30:10
 * @LastEditors: gengmh g06m19h@163.com
 * @LastEditTime: 2026-03-09 23:11:45
 * @FilePath: /demo1/demo.test.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
/* global describe, it, expect, beforeAll, afterAll, beforeEach, afterEach, test, jest, axios */
import { roolCallback,getData } from './demo.js';
import axios from "axios"

// Mock axios to avoid actual HTTP requests
jest.mock('axios');


describe('getData 接口测试', () => {

  beforeEach(() => {
    // Clear mocks before each test
    jest.clearAllMocks();
  });

  test.only('测试roolcallback', () => {
    const mockCallback = jest.fn();
    mockCallback.mockReturnValueOnce('hell0 sh!');
    mockCallback.mockImplementationOnce(() => {
      return {
        a:1
      }
    });
    roolCallback(mockCallback);
    roolCallback(mockCallback);
    console.log(1111, mockCallback.mock,mockCallback.mock.results[1].value.a);
  });


  test('测试 getdata 接口', async () => {
    // Mock the response data
    const mockData = { message: 'success', data: [1, 2, 3] };
    axios.get.mockResolvedValue({ data: mockData });
    // Call the fetchData function
    await getData().then(resp => {
      expect(resp).toEqual(mockData);
    });
   
  });
});
