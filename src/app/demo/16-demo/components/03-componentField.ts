import { Component, signal, viewChild } from '@angular/core';
import { ZField, ZFieldAction } from '../../../ui/ZField';
/**
 * 组件封装思路
 * 有一个数据
 *  1. 当前这个组件要使用
 *  2. 对应的子组件也要使用
 * 
 * 父组件 
 *  - 子组件
 * 
 * 把数据放在父组件
 * 所有的修改都由父组件去操作
 * 
*/

@Component({
  selector: 'component-comm',
  imports: [ZField, ZFieldAction],
  templateUrl: './html/component-field.html',
})
export class ComponentComm {
  text = signal('angular');
}