import { Component, input } from '@angular/core';
import { ComponentComm } from './components/componentComm';

/**
 * 横切 API
 * 1. 统一错误处理
 * 2. 动画
 * 3. 国际化
 * 4. 动态组件
*/

@Component({
    selector: 'demo15',
    imports: [ComponentComm],
    template: `
    <component-comm></component-comm>
  `
})

export class Demo15 {}