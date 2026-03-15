/*
 * @Author: gengmh g06m19h@163.com
 * @Date: 2026-03-14 22:15:23
 * @LastEditors: gengmh g06m19h@163.com
 * @LastEditTime: 2026-03-14 22:18:57
 * @FilePath: /jest-demo1/setup-jquery.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
const $ = require('jquery');

// 将 jQuery 添加到全局作用域
global.$ = $;
global.jQuery = $;

// 确保 document.body 存在
if (!document.body) {
  const body = document.createElement('body');
  document.appendChild(body);
}

// 确保 document.documentElement 存在
if (!document.documentElement) {
  const html = document.createElement('html');
  document.appendChild(html);
}

// 确保 document.head 存在
if (!document.head) {
  const head = document.createElement('head');
  document.documentElement.appendChild(head);
}

// 确保 document.body 有 children 属性
if (document.body && !document.body.children) {
  Object.defineProperty(document.body, 'children', {
    get: function() {
      return this.childNodes;
    }
  });
}
