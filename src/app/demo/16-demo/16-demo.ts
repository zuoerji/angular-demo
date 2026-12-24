import { Component, input } from '@angular/core';
import { ComponentComm } from './components/componentComm';

/**
 * 横切 
*/

@Component({
    selector: 'demo16',
    imports: [ComponentComm],
    template: `
    <component-comm></component-comm>
  `
})

export class Demo16 {}