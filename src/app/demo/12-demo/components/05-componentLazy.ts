import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
/**
 * 路由懒加载
 * loadComponent / loadChildren
 * 
 * loadComponent: 懒加载一个组件
 * loadChildren: 懒加载一组路由
*/

@Component({
  selector: 'component-comm',
  templateUrl: './html/component-lazy.html',
  styleUrl: './html/css/index.css',
})
export class ComponentComm {
  router = inject(Router);

  goLazy() {
    this.router.navigateByUrl('/demo12/lazy/one');
  }
}