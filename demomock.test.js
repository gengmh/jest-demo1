// jest.mock('./demomock')

import { fetchData } from './demomock'
// 同步函数的引入方式
const {getNumber} = jest.requireActual('./demomock')

test('fetchData 测试异步函数mock方法', () => {
    fetchData().then(data => {
        expect(data).toEqual({ id: 1, name: 'John Doe' })
    
    })
    
})

test('测试同步函数getNumber方法', () => {
    expect(getNumber()).toEqual(123)
})