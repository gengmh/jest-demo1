/*
 * @Author: gengmh g06m19h@163.com
 * @Date: 2026-03-07 11:08:52
 * @LastEditors: gengmh g06m19h@163.com
 * @LastEditTime: 2026-03-10 21:29:56
 * @FilePath: /demo1/babel.config.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
module.exports = {
  presets: [
    ['@babel/preset-env', {
      targets: {
        node: '20'
      }
    }]
  ],
  plugins: [
    '@babel/plugin-transform-runtime',
    '@babel/plugin-transform-modules-commonjs'
  ]
};
