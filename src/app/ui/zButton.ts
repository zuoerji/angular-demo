import { Component, input, output } from "@angular/core";
import { MatButton } from "@angular/material/button";

export type Appearance = 'filled' | 'outlined' | 'text' | 'tonal';
/**
 * 外观: filled | outlined | text | tonal 
 * 禁止: disabled
 * 加载: loading
 * 点击事件: pressed
 * 自定义属性: dataTest
 * 
*/

@Component({
  selector: 'z-button',
  imports: [MatButton],
  template: `
    <button
      [matButton]="appearance()"
      [disabled]="disabled() || loading()"
      [attr.data-test]="dataTest() || null"
      (click)="pressed.emit()"
    >
      @if (loading()) {
        处理中...
      } @else {
        <ng-content />  
      }
    </button>
  `
})
export class ZButton {
  // 外观
  readonly appearance = input<Appearance>('filled');
  // 禁用
  readonly disabled = input(false);
  // 加载
  readonly loading = input(false);
  // 自定义
  readonly dataTest = input('');
  // 点击事件
  readonly pressed  = output();
}

