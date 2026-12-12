import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { JsonPipe } from '@angular/common';
/**
 * navigate
 * 1. router.navigate([]) 
 * 2. router.navigate([],{})
 * options:
 *  1. queryParams: 设置参数
 *  2. fragment: 设置哈希片段 (http://xxx.xx.com/demo12/12#top)
 *  3. preserveFragment: 将当前的哈希片段保存到下次导航中(true:保存|false:不保存)
 *  4. queryParamsHandling: 参数处理的策略
 *    1. merge: 新的值合并
 *    2. preserve: 保留旧参数
 *  5. relativeTo: 相对路径,如果不传,就是跟目录
 *  
 *  注意: navigate(['地址'])
 *  ../ -> 返回上一级
*/

@Component({
  selector: 'component-comm',
  imports: [RouterLink, RouterLinkActive, JsonPipe],
  templateUrl: './html/component-navigate.html',
  styleUrl: './html/css/index.css',
})
export class ComponentComm {
  router = inject(Router);
  route = inject(ActivatedRoute);

  paramMap = toSignal(this.route.paramMap, { initialValue: null });
  queryParamMap = toSignal(this.route.queryParamMap, { initialValue: null });

  goId() {
    this.router.navigate(['/demo12',22]);
  }
  goQuery() {
    this.router.navigate([], {
      queryParams: { page: 2 },
      fragment: 'top11',
      queryParamsHandling: 'preserve'
    })
  }
  goNewQuery() {
    this.router.navigate(['/demo12',14],{
      preserveFragment: true
    })
  }

  callback() {
    this.router.navigate(['../'],{
      relativeTo: this.route
    })
  }
  callbackRoot() {
    this.router.navigate(['../'])
  }
}