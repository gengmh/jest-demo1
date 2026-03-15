const $ = require('jquery');

const addDiv = (targetBody = document.body) => {
  try {
    // 如果传入的是字符串，则使用jQuery选择器
    if (typeof targetBody === 'string') {
      $(targetBody).append('<div></div>');
      return true;
    } else {
      // 如果传入的是DOM元素，则使用jQuery包装并append
      $(targetBody).append('<div></div>');
      return true;
    }
  } catch (error) {
    console.error('Error adding div:', error);
    return false;
  }
};

// 导出jQuery以便测试中可以使用
module.exports = { addDiv, $ };