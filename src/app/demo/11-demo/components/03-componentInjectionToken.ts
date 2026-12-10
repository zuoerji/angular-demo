import {Component, inject, Injectable, InjectionToken, signal} from '@angular/core';

/**
 * 依赖注入
 * 注入令牌/钥匙
 * InjectionToken
 * 因为 inject 注入的必须是类,用这个的话,可以不是类
 * 
 * inject: 注入 参数
 * inject(xxxx , { options })
 * options:
 *  1. optional: 如果本身的注入的对象,没有数据,就会报错
 *  2. self: 仅当前层
 *  3. skipSelf: 从父级开始向上取
 * 
 * providers: 
 *  1. useValue: 具体的值
 * 
 * */

const API_BASE_URL = new InjectionToken<string>('API_BASE_URL', {
  providedIn: 'root',
  factory: () => 'http://lcoalhost:8080'
});

const MISSING = new InjectionToken<string>('MISSING');
const MESSAGE = new InjectionToken<string>('MESSAGE');

@Component({
  selector: 'component-child',
  providers: [{ provide: MESSAGE, useValue: '子组件提供的数据' }],
  template: `
    <div class="lab">
      <div class="lab-title">child</div>
      <div>missing: {{ missing }}</div>
      <div>selfMessage: {{ selfMessage }}</div>
      <div>skipSelfMessage: {{ skipSelfMessage }}</div>
    </div>
  
  `
})
class ComponentChild {
  missing = inject(MISSING, { optional: true });
  selfMessage = inject(MESSAGE, { optional: true, self: true }) ?? "null 作用在本层"
  skipSelfMessage = inject(MESSAGE, { optional: true, skipSelf: true }) ?? "null"
}

@Component({
  selector: 'component-father',
  imports: [ComponentChild],
  providers: [{ provide: MESSAGE, useValue: '父组件提供的数据' }],
  template: `
    <div class="lab">
      <div class="lab-title">father</div>
      <div>
        <component-child />
      </div>
    </div>
  `
})
class ComponentFather {}

@Component({
  selector: 'component-comm',
  imports: [ComponentFather],
  providers: [{ provide: MISSING, useValue: '根组件提供的数据' }],
  templateUrl: './html/component-injectionToken.html'
})
export class ComponentComm {
  baseUrl = inject(API_BASE_URL);
  
}