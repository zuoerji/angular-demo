/**
 * 在请求头里面,加上 token(身份令牌)
 * */ 
import type { HttpInterceptorFn } from '@angular/common/http';
export const authInterceptor:HttpInterceptorFn = (req, next) => {
  // req: HttpRequest 对象 req.clone() 创造一份新 http 对象
  // next: 函数,调用 next 把请求往下传 ,如果补调用, 请求就停在这一层
  const token = '888888888888888888888888888888888888888';
  if (token && req.url.startsWith('/api')) {
    const cloned = req.clone({
      setHeaders: { Authorization: `Bearer ${token}` }
    });
    return next(cloned);
  }

  return next(req);
}