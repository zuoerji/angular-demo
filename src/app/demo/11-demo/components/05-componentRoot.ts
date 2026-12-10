import {Component, inject, Injectable, InjectionToken, signal, input } from '@angular/core';

/**
 * 依赖注入
 * providedIn
 * @Injectable({ providedIn: 'root' })
 * 
 * 注意:  当 providedIn 不是设置 root 的时候,需要手动引入
 * 
 * root: 
 *  1. 是单例模式,在哪里使用都是访问同一个对象
 *  2. 不需要手动 注入(providers)
 * 
 * 没有设置 root:
 *  1. 不是单例模式,创建出来的都是新的,互不干扰
 *  2. 需要手动注入(providers)
 * */

let instance = 0;
@Injectable({ providedIn: 'root' })
class GlobalCounter {
  id = ++instance;
  count = signal(0);
}

@Injectable()
class LocalCounter {
  id = ++instance;
  count = signal(0);
}

@Component({
  selector: 'local-card',
  providers: [LocalCounter],
  template: `
    <div class="lab">
      <div class="lab-title">{{ title() }}</div>
      <p>实例: {{ counter.id }}</p>
      <p>count: {{ counter.count() }}</p>
      <button (click)="counter.count.update(n => n +1)">count + 1</button>
    </div>
  `
})
export class LocalCard {
  title = input('局部实例');
  counter = inject(LocalCounter);
}


@Component({
  selector: 'global-card',
  template: `
    <div class="lab">
      <div class="lab-title">{{ title() }}</div>
      <p>实例: {{ counter.id }}</p>
      <p>count: {{ counter.count() }}</p>
      <button (click)="counter.count.update(n => n +1)">count + 1</button>
    </div>
  `
})
export class GlobalCard {
  title = input('全局实例');
  counter = inject(GlobalCounter);
}

@Component({
  selector: 'component-comm',
  imports: [LocalCard, GlobalCard],
  templateUrl: './html/component-root.html'
})
export class ComponentComm {

}