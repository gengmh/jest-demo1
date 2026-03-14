/*
 * @Author: gengmh g06m19h@163.com
 * @Date: 2026-03-11 16:04:13
 * @LastEditors: gengmh g06m19h@163.com
 * @LastEditTime: 2026-03-11 16:08:19
 * @FilePath: /demo1/__mocks__/demomock.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */

export const fetchData = () => {
    return new Promise((resolve) => {
            resolve({ id: 1, name: 'John Doe' })
    })
}