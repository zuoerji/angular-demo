/**
 * 父组件元素:
 * label
 * 输入框
 * 清空数据[按钮]
 * 插槽[默认插槽]
 * 
 * 子组件元素:
 * 按钮
 * 插槽[默认插槽]
 * 展示数据
 * 
 * 问题:
 *  1. 子组件怎么拿到父组件的数据
 *  2, 子组件怎么去调用父组件的方法呢
 * 
 * 通过依赖注入解决这个问题
*/

import { Component, forwardRef, inject, InjectionToken, input, model, WritableSignal } from "@angular/core";
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatButton } from '@angular/material/button';

export interface ZFieldContext {
  value: WritableSignal<string>;
  clear(): void
}

export const Z_FIELD_CTX = new InjectionToken<ZFieldContext>('Z_FIELD_CTX');



@Component({
  selector: 'z-field-action',
  imports: [MatButton],
  template: `
    <button matButton="text" (click)="fire()">
      <ng-content />
      <span class="act-value">(看到: {{ current() }})</span>
    </button>
  `,
  styles:`
    .act-value {
      color: #6b7280;
      font-size: 12px;
    }
  `
})
export class ZFieldAction {
  ctx = inject(Z_FIELD_CTX, { optional: true });

  current() {
    const v = this.ctx?.value() ?? '';
    return v === '' ? '空' : v;
  }

  fire() {
    this.ctx?.clear();
  }
}
/**
 * useExisting: 创建别名
 * forwardRef: 延迟解析令牌的那一刻,解决类还没有定义完,就要引用自己的时序问题
 * 
*/

@Component({
  selector: 'z-field',
  imports: [MatFormField, MatLabel, MatInput, MatButton],
  providers: [{
    provide: Z_FIELD_CTX, 
    useExisting: forwardRef(() => ZField)
  }],
  template:`
    <mat-form-field appearance="outline">
      <mat-label>{{ label() }}</mat-label>
      <input matInput [value]="value()" (input)="onInput($event)" placeholder="请输入" />
    </mat-form-field>
    <div class="field-foot">
      <button matButton="text" (click)="clear()">父组件清空</button>
      <ng-content />
    </div>
  `
})
export class ZField implements ZFieldContext {
  label = input('字段标签');
  value = model('');

  onInput(e: Event) {
    this.value.set((e.target as HTMLInputElement).value);
  }

  clear() {
    this.value.set('')
  }
}