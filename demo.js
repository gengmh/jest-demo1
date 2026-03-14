/*
 * @Author: gengmh g06m19h@163.com
 * @Date: 2026-03-09 22:29:14
 * @LastEditors: gengmh g06m19h@163.com
 * @LastEditTime: 2026-03-09 22:58:23
 * @FilePath: /demo1/demo.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import axios from "axios"

export const roolCallback = (callback) => {
   callback('sh')
}

export const getData =  () => {
   return axios.get('/api').then(res => 
      res.data
   )
}