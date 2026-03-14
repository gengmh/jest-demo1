/*
 * @Author: gengmh g06m19h@163.com
 * @Date: 2026-03-08 22:03:05
 * @LastEditors: gengmh g06m19h@163.com
 * @LastEditTime: 2026-03-11 15:21:06
 * @FilePath: /demo1/fetchData.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import axios from "axios";

export const fetchData = (fn) => {
    axios.get("http://www.dell-lee.com/react/api/demo.json").then(resp => {
        fn(resp.data);
    })
       
};

export const fetchData1 = () => {
    return axios.get("http://www.dell-lee.com/react/api/demo1.json")
       
};

export const fetchData2 = () => {
    return axios.get("http://www.dell-lee.com/react/api/demo.json")
       
};

export const fetchData3 = () => {
    return axios.get("http://www.dell-lee.com/react/api/demo1.json")
       
};
