import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ResultResponse, User, ResultData } from '../../../../../shared/types';
import { catchError, of, retry, timeout } from 'rxjs';
/**
 * HTTP
 * 错误处理 / 重试 / 超时
 * 
 * 错误处理: 数据兜底
 * 重试: 如果请求失败,可以设置重试几次
 * 超时: 超时兜底
 * 
*/

@Component({
  selector: 'component-comm',
  templateUrl: './html/component-handler.html'
})
export class ComponentComm {
  http = inject(HttpClient);
  result = signal('还没发请求');
  // 错误处理
  catchError() {
    this.http.get<ResultResponse<User>>('/api/user1/44')
    .pipe(catchError(() => of('数据兜底')))
    .subscribe(res => {
      console.log(res, '===res===');
      this.result.set(`catchError: ${res}`);
    })
  }
  // 重试
  retry() {
    this.http.get<ResultResponse<User>>('/api/user1/7')
      .pipe(retry(1))
      .subscribe(res => {
        console.log(res, '====res====');
        this.result.set(`retry(2): ${res}`);
      })
  }
  // 超时
  timeout() {
    this.http.get<ResultResponse<User>>('/api/timeout')
      .pipe(timeout(500), catchError(() => of('超时兜底')))
      .subscribe(res => {
        console.log(res, '===res==timeout');
        this.result.set(`timeout: ${res}`);
      })
  }

}