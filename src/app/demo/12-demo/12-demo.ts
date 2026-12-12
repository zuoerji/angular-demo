import { Component } from '@angular/core';
import { ComponentComm } from './components/componentComm';

/**
 * 路由
 * 1. 路由配置
 * 2. 路由跳转(页面跳转|函数跳转)
 * 3. 路由内容占位符
 * 4. 路由参数
 * 5. 路由懒加载
 * 6. 路由守卫
*/

@Component({
  selector: 'demo12',
  imports: [ComponentComm],
  template: `
    <component-comm></component-comm>
  `
})

export class Demo12 {}