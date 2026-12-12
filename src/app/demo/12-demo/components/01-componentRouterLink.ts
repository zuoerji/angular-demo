import { Component, inject } from '@angular/core';
import { RouterLink, Router, RouterOutlet } from '@angular/router';
/**
 * 1. routerLink
 *  1. 绝对路径 -> <a routerLink="/demo10">xxx</a>
 *  2. 相对路径 -> <a routerLink="setting">xxx</a>
 *  3. 动态路径 -> <a [routerLink]="变量">xxx</a>
 * 
 * RouterOutlet: 路由内容占位符
 * Router: 路由对象(路由的信息)[单例模式]
 * 
*/

@Component({
  selector: 'component-comm',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './html/component-router-link.html'
})
export class ComponentComm {
  router = inject(Router);
  routerLinks = ['/demo3','99'];
  constructor() { 
    console.log(this.router, '===router===')
  }
}