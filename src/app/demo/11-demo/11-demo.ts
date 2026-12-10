import { Component } from '@angular/core';
import { ComponentComm } from './components/componentComm';

/**
 * 依赖注入
 * 
*/

@Component({
  selector: 'demo11',
  imports: [ComponentComm],
  template: `
    <component-comm></component-comm>
  `
})

export class Demo11 {}