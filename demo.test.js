const { addDiv } = require('./demo');

test('测试 addDiv', () => {
  // 检查 document.body 是否存在
  expect(document.body).toBeDefined();
  
  // 在调用addDiv之前检查body状态
  const originalBodyLength = document.body.children.length;
  expect(originalBodyLength).toBeGreaterThanOrEqual(0);
  
  // 调用函数，使用默认的document.body
  addDiv();
  
  // 使用原生JavaScript检查 body 中是否添加了 div 元素
  const newBodyLength = document.body.children.length;
  expect(newBodyLength).toBeGreaterThan(originalBodyLength);
  expect(document.body.querySelector('div')).not.toBeNull();
});
