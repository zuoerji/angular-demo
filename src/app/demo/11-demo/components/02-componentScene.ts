import {Component, inject, Injectable, signal} from '@angular/core';

/**
 * 依赖注入
 * @Injectable + provideIn + inject
 * 
 * 使用的地方
 * 
 * 1. 在变量初始化的时候
 * 2. 可以在 constructor 参数里面使用 
 * 3. 在 constructor 函数里面使用
 * 
 * 注意: inject 注入不能在某个函数里面去触发,只能在以上三种情况下注入
 * 
 * */
let instance = 0;
@Injectable({providedIn: 'root'})
export class Counter {
  id = ++instance;
  count = signal(0);
  label = '初始化数据';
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
      <div>label: {{ label }}</div>
      <div>lateLabel: {{ lateLabel() }}</div>
      <button class="primary" (click)="store.add()">child1 + add</button>
      <button class="primary" (click)="changeLateLabel()">改变 lateLabel</button>
     </div>
  `
})
class ComponentChild1 {
  store = inject(Counter);
  // constructor( private store: Counter) {}
  label: string;
  lateLabel = signal<string>('lateLabel-初始化的值');
  constructor() {
    this.label = `构造函数拿到的:${inject(Counter).label}`;
    // this.changeLateLabel();
  }
  changeLateLabel() {
    console.log('changeLateLabel');
    let string = inject(Counter).label;
    this.lateLabel.set(`点击后,更改的值:${string}`);
  }
}


@Component({
  selector: 'component-comm',
  imports: [ComponentChild1],
  templateUrl: './html/component-scene.html'
})
export class ComponentComm {
  // store = inject(Counter);
  constructor( private store: Counter) {}
}