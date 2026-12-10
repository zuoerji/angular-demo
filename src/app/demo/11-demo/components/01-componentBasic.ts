import {Component, inject, Injectable, signal} from '@angular/core';

/**
 * 依赖注入
 * 
 * @Injectable + provideIn + inject
 * 注意：
 *  1. 依赖注入的必须是一个 类 class
 *  2. 如果使用 provideIn: 'root'， 设置了单例模式(无论谁使用，只有一个对象) 
 *      组件：  
 *        子组件1： inject(依赖)
 *        子组件2： inject(依赖)
 * 
 * */
let instance = 0;
@Injectable({providedIn: 'root'})
export class Counter {
  id = ++instance;
  count = signal(0);
  add() {
    this.count.update( n => n + 1);
  }
}

@Component({
  selector: 'component-child1',
  template: `
    <div class="lab">
      <div class="lab-title"> child1</div>
      <div>实例 ID： {{ store.id }}</div>
      <div>count： {{ store.count() }}</div>
      <button class="primary" (click)="store.add()">child1 + add</button>
     </div>
  `
})
class ComponentChild1 {
  store = inject(Counter);
}

@Component({
  selector: 'component-child2',
  template: `
    <div class="lab">
      <div class="lab-title"> child2</div>
      <div>实例 ID： {{ store.id }}</div>
      <div>count： {{ store.count() }}</div>
      <button class="primary" (click)="store.add()">child2 + add</button>
     </div>
  `
})
class ComponentChild2 {
  store = inject(Counter);
}


@Component({
  selector: 'component-comm',
  imports: [ComponentChild1, ComponentChild2],
  templateUrl: './html/component-basic.html'
})
export class ComponentComm {
  store = inject(Counter);
}