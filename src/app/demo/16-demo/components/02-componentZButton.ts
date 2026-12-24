import { Component, signal, viewChild } from '@angular/core';
import { MatButtonModule, MatButton } from '@angular/material/button';
import { MatIcon, MatIconModule } from '@angular/material/icon';
import { NaiveButton } from '../../../ui/naiveButton';
import { ZButton } from '../../../ui/zButton';
/**
 * 组件封装 
 * 1. 简单的包一层  <button matButton></button>
 * 2. 需要在组件内部转发属性
 *    <button disabled></button>
*/

@Component({
  selector: 'component-comm',
  imports: [MatButtonModule, MatIconModule, NaiveButton, ZButton],
  templateUrl: './html/component-zButton.html',
})
export class ComponentComm {
  disabled = signal(false);
  loading = signal(false);
  onClick() {
    console.log('click');
  }
}