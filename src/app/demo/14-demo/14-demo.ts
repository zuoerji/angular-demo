import { Component, input } from '@angular/core';
import { ComponentComm } from './components/componentComm';

/**
 * 表单
 * 1. 基础表单
 * 2. 表单的状态
 * 3. 表单验证(内部验证 | 自定义验证)
 * 4. 表单 FormGroup 的使用
 * 
*/

@Component({
    selector: 'demo14',
    imports: [ComponentComm],
    template: `
    <component-comm></component-comm>
  `
})

export class Demo14 {}