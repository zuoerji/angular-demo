import { Call } from '@angular/compiler';
import {Component, inject, Injectable, InjectionToken, signal, input, Service } from '@angular/core';
/**
 * 依赖注入
 * @Service 跟 @Injectable 的区别
 * 
 * 1. @Service 默认是全局(单例模式) @injectable({ provideIn: 'root' })
 * 2. @Service({ autoProvided: false }) 局部的(非单例模式)
 *    必须在 providers 里面手动添加
 * */

let instance = 0;

@Service({ autoProvided: false })
class Counter {
  id = ++instance;
  count = signal(0);
  add() {
    this.count.update(n => n + 1);
  }
}

@Component({
  selector: 'component-child',
  providers: [Counter],
  template: `
    <div class="lab">
      <div class="lab-title">子组件</div>
      <p> 实例: {{ store.id }} </p>
      <p> count: {{ store.count() }} </p>
      <button (click)="store.add()"> 子组件 count + 1</button>
    </div>
  `
})
class ComponentChild {
  store = inject(Counter);
}

@Component({
  selector: 'component-comm',
  imports: [ComponentChild],
  providers: [Counter],
  templateUrl: './html/component-comm.html'
})
export class ComponentComm {
  store = inject(Counter);
}