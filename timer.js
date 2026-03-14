/*
 * @Author: gengmh g06m19h@163.com
 * @Date: 2026-03-12 21:26:24
 * @LastEditors: gengmh g06m19h@163.com
 * @LastEditTime: 2026-03-12 21:51:35
 * @FilePath: /demo1/timer.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
export default (callback) => {
    setTimeout(() => {
        callback()
        setTimeout(() => {
            callback()
        }, 3000);
    }, 3000);
}