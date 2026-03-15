/*
 * @Author: gengmh g06m19h@163.com
 * @Date: 2026-03-07 11:08:52
 * @LastEditors: gengmh g06m19h@163.com
 * @LastEditTime: 2026-03-14 21:55:25
 * @FilePath: /demo1/babel.config.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
module.exports = {
  presets: [
    ['@babel/preset-env', {
      targets: {
        node: '20'
      },
      // 关键配置：
        // 'false' 表示保留 import/export 语法，让 Jest 自己处理（推荐 Jest 27+）
        // 'commonjs' 表示转换为 require/module.exports (旧版 Jest 或特定需求)
        // 如果你遇到 default 导入问题，尝试显式设置为 'commonjs' 看看是否解决
        modules: 'commonjs', 
    }]
  ],
  plugins: [
    '@babel/plugin-transform-runtime',
    '@babel/plugin-transform-modules-commonjs'
  ]
       
};
