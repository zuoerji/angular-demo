import {Component, LOCALE_ID, inject, signal, input, ComponentRef, viewChild, ViewContainerRef } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

/**
 * 动态组件
 * 创建组件的方式:
 *  1. 使用字符串 通过 innerHTML
 *  2. 使用 bypassSecurityTrustHtml 创建 通过 innErHTML
 *  3. 使用 createComponent 方式创建挂载
 * 
 * 动态创建组件的方式能不能是使用一下场景
 *  1. 点击事件(原生事件) 能否生效
 *  2. js 脚本能否执行
 * 
 * raw 和 trusted 的区别:
 *  1. 两个同时都不能触发 js 脚本
 *  2. raw 会把整个 script 干掉, trusted 不会,但是不会触发 js
 *  3. trusted 可以支持内联 (svg path use) iframe | style
 * 
 * 
 * */

const HTML = 
`<p><style>#box{color:red;}</style>html 字符串生成的 <span id="box">点击</span><script data-evil="2">
        const box = document.querySelector('#box);
        console.log(box, '===box====');
        box.onclick = () => {
            console.log('box');
        }
</script></p>

`

@Component({
  selector: 'component-child',
  template: `<div class="child-label" (click)="onClick()"> {{ label() }} </div>`,
  styles: [
    `
    .child-label {
      padding: 20px 40px;
      border: 1px solid #ccc;
    }
    `
  ]
})
class ComponentChild {
  label = input('未命名');
  onClick() {
    console.log(this.label())
  }
}

@Component({
    selector: 'component-comm',
    templateUrl: './html/component-comm.html',
})
export class ComponentComm {
  raw = HTML;
  trusted: SafeHtml;
  refs = signal<ComponentRef<ComponentChild>[]>([]);
  vcr = viewChild.required('host', { read: ViewContainerRef });
  id = signal(0)
  constructor(sanitizer: DomSanitizer) {
    this.trusted = sanitizer.bypassSecurityTrustHtml(HTML)
  }
  add() {
    const ref = this.vcr().createComponent(ComponentChild);
    const n = this.id() + 1;
    ref.setInput('label', `第 ${n} 个`);
    this.id.set(n);
    this.refs.update(l => [...l, ref]);
  }
  destroyLast() {
    const list = this.refs();
    const last = list[list.length - 1];
    if (!last) return;
    last.destroy();
    this.refs.set(list.slice(0, -1));
  }
}