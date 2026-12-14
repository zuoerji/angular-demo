/**
 * 处理响应数据
 * 1. 筛选,属于响应的数据
 * 2. 统一错误处理
*/

import { HttpInterceptorFn, HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { catchError, map, throwError } from 'rxjs';
export const transformResponseInterceptor:HttpInterceptorFn = (req, next) => {
  // req: Http 对象
  // next: 需要调用 next 函数去,传下去
  return next(req).pipe(
    map((event) => {
      // 判断属于响应数据
      if (event instanceof HttpResponse && event.body) {
        const body = event.body as any;
        if (body?.data?.name) {
          body.data.name = `${body.data.name} (来自于拦截器)`
        }
        if (body?.message) {
          body.message = `[已处理-来自于拦截器] ${body.message}`
        }
        return event.clone({ body })
      }
      return event;
    }),
    catchError((error: HttpErrorResponse) => {
      let userMessage = '请求失败,请稍后再试';
      // 404 | 500
      if(error.status === 404) {
        userMessage = '请求资源不存在';
      } else if(error.status === 502) {
        userMessage = '服务器开小差,请稍后再试';
      } else if(error.error?.message) {
        userMessage = error.error.message;
      }
      console.error(`[Http ${error.status}] ${req.method} ${req.url}`);
      // 统一弹出提示
      alert(userMessage);

      // 重新抛出
      return throwError(() => new Error(userMessage));
    })
  )
}