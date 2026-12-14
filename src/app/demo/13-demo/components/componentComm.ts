import { Component, inject, signal } from '@angular/core';
import { HttpClient, httpResource } from '@angular/common/http';
import { ResultResponse, User, ResultData } from '../../../../../shared/types';
import { JsonPipe } from '@angular/common';
/**
 * HTTP
 * httpResource 的使用
 * 
 * this.http.get|set('地址')
 * .pipe(catchError| retry |timeout)
 * .subscribe()
 * 
 * 区别
 * 1.请求可以选择发或者不发
 * 2.接受一个变量,这个变量里面就有属性
 *  error: 报错信息
 *  isLoading: loading 状态
 *  hasValue: 是否有值
 *  value: 值
 * xxx = httpResource(() => xxx ? undefined : '/api/user/112')
*/

@Component({
  selector: 'component-comm',
  imports: [JsonPipe],
  templateUrl: './html/component-comm.html'
})
export class ComponentComm {
  http = inject(HttpClient);
  id = signal(0);
  userRes = httpResource(() => this.id() === 0 ? undefined : `/api/auth/${this.id()}`);

  setUserId(id: number) {
    this.id.set(id);
  }
}