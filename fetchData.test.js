/*
 * @Author: gengmh g06m19h@163.com
 * @Date: 2026-03-08 12:05:50
 * @LastEditors: gengmh g06m19h@163.com
 * @LastEditTime: 2026-03-09 22:10:37
 * @FilePath: /demo1/fetchData.test.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
/* eslint-env jest */
import { fetchData , fetchData1,fetchData2,fetchData3} from "./fetchData";

// Mock axios to avoid making real HTTP requests

test("fetchData 返回值是：{success: true}",   (done) => {
  fetchData((data) => {
    expect(data).toEqual({ success: true });
    done()
  })
});

test("fetchData1 返回值是：404",  () => {
    expect.assertions(1)
    return fetchData1().catch((error) => {
      expect(error.toString().indexOf('404') > -1).toBe(true)
  })
});

test("fetchData2 返回值是：{success: true}",  () => {
    return expect(fetchData2()).resolves.toMatchObject({
      data:{
        success: true
      }
    })
});

test("fetchData3 返回值是：404",  () => {
    return expect(fetchData3()).rejects.toThrow()
});

test("fetchData3 返回值是：404",  async () => {
    await expect(fetchData3()).rejects.toThrow()
});

test("fetchData2 返回值是：{success: true}",  async () => {
  const resp = await fetchData2();
  expect(resp.data).toEqual({
    success: true
  })
});

test("fetchData2 返回值是：404",  async () => {
  expect.assertions(1)
  try {
    await fetchData3();
  }catch(error){
    expect(error.toString()).toMatch('404') //期望返回值 中有一个404
  }
});