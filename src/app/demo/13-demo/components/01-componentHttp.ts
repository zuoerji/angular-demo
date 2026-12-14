import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ResultResponse, User, ResultData } from '../../../../../shared/types';
/**
 * HTTP
 * 原因: 前端的端口和后端的端口不一致,所以前端需要做接口代理
 * 1. 创建 proxy.conf.json
 * 2. angular.json 文件中配置 proxy.conf.json 文件
 * "server": {
  *  "options": {
        "port": 3003,
        "proxyConfig": "proxy.conf.json"
      },
 *  }
*/

@Component({
  selector: 'component-comm',
  templateUrl: './html/component-http.html'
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