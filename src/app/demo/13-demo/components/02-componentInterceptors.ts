import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ResultResponse, User, ResultData } from '../../../../../shared/types';
/**
 * HTTP
 * 拦截器: withInterceptors
 * 
 * 统一加参数或者配置的地方
 * 1. 加 token, 加载 请求头里面
 * 2. 处理数据, data.data.xxxx -> data.xxx
 * 3. 请求错误, 500 | 404 统一处理报错内容
*/

@Component({
  selector: 'component-comm',
  templateUrl: './html/component-interceptors.html'
})
export class ComponentComm {
  http = inject(HttpClient);
  result = signal('还没发请求')

  getUser() {
    this.http.get<ResultResponse<User>>('/api/user/1').subscribe(res => {
      console.log(res, '===res=====');
      if(res.success) {
        this.result.set(`GET 请求成功: id=${res.data.id}, name=${res.data.name},age=${res.data.age}`)
      }
    })
  }
  postMessage() {
    this.http.post<ResultResponse<ResultData>>('/api/course',{ version: '22' }).subscribe((res) => {
      console.log(res, '====res===');
      if (res.success) {
        this.result.set(`POST 请求成功: version=${res.data.version}, name=${res.data.name}`)
      }
    })
  }
}