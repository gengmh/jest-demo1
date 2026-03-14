/*
 * @Author: gengmh g06m19h@163.com
 * @Date: 2026-03-11 15:04:05
 * @LastEditors: gengmh g06m19h@163.com
 * @LastEditTime: 2026-03-11 15:46:57
 * @FilePath: /demo1/democonfig.test.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { generateConfig, generateOtherConfig } from "./demoConfig.js";

// test('测试 generateConfig 函数', () => {
//     // expect(generateConfig()).toEqual({
//     //     server: "http://localhost",
//     //     port: 8080

//     // })
//     //-------------可以用snapshot测试----------------
//     expect(generateConfig()).toMatchSnapshot({
//         time: expect.any(Number)
//     });
// })

// test('测试 generateOtherConfig 函数', () => {
//     // expect(generateConfig()).toEqual({
//     //     server: "http://localhost",
//     //     port: 8080

//     // })
//     //-------------可以用snapshot测试----------------
//     expect(generateOtherConfig()).toMatchSnapshot();
// })

test("测试 行内snapshot-------generateOtherConfig 函数", () => {
  // expect(generateConfig()).toEqual({
  //     server: "http://localhost",
  //     port: 8080

  // })
  //-------------可以用snapshot测试 行内快照会把测试用例写在这里----------------
  expect(generateOtherConfig()).toMatchInlineSnapshot(`undefined`);
});
