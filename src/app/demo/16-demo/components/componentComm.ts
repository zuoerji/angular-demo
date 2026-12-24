import { Component, signal, viewChild,ElementRef, afterRenderEffect } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { ZButton } from '../../../ui/zButton';
/**
 * 主题色
 * 
 * 默认主题色: #005cbb
 * 主题色的变量: --mat-sys-primary
 * 
 * afterRenderEffect: 收集依赖,依赖发生变化,重新执行回调, 需要渲染之后
 * effect: 收集依赖,依赖发生变化,重新执行回调
*/

@Component({
  selector: 'component-comm',
  imports: [MatButton, ZButton],
  styleUrl: './style/theme.css',
  templateUrl: './html/component-comm.html',
})
export class ComponentComm {
  scope = viewChild('scope',{ read: ElementRef });
  primary = signal('#005cbb');

  constructor() {
    afterRenderEffect(() => {
      const color = this.primary();
      const el = this.scope()?.nativeElement as HTMLElement | undefined;
      if (el) el.style.setProperty('--mat-sys-primary', color); 
    })
  }

  
}