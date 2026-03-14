/*
 * @Author: gengmh g06m19h@163.com
 * @Date: 2026-03-11 16:01:14
 * @LastEditors: gengmh g06m19h@163.com
 * @LastEditTime: 2026-03-11 16:19:12
 * @FilePath: /demo1/demomock.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import axios from "axios";

export const fetchData = () => {
    return axios.get('/api/data')
        .then(response => response.data)
}

export const getNumber = () => {
    return 123
}