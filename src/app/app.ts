import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

/**
 * 外壳组件：左侧常量目录 + 右侧当前 API 的 demo。
 * 录制时切 API 只要点一下。目录按「章」分组，前 5 章 16 个 API。
 */
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="shell">
      <nav class="sidebar">
        <div class="sidebar-item">
            <h1>Angular 22 · API 遍历</h1>
            <div class="group-title">第 1 章 </div>
            <a routerLink="/demo1" routerLinkActive="active">@Component 基本使用</a>
            <a routerLink="/demo2" routerLinkActive="active">模板绑定</a>
            <a routerLink="/demo3/12" routerLinkActive="active">组件通信</a>
            <a routerLink="/demo4/" routerLinkActive="active">内置控制流</a>
            <a routerLink="/demo5/" routerLinkActive="active">signal</a>
            <a routerLink="/demo6/" routerLinkActive="active">管道 Pipe</a>
            <a routerLink="/demo7/" routerLinkActive="active">指令</a>
            <a routerLink="/demo8/" routerLinkActive="active">内容投影</a>
            <a routerLink="/demo9/" routerLinkActive="active">视图/内容查询</a>
            <a routerLink="/demo10/" routerLinkActive="active">生命周期</a>
            <div class="group-title">第 2 章 </div>
            <a routerLink="/demo11/" routerLinkActive="active">依赖注入</a>
            <a routerLink="/demo12/" routerLinkActive="active">路由</a>
            <a routerLink="/demo13/" routerLinkActive="active">HTTP</a>
            <a routerLink="/demo14/" routerLinkActive="active">表单</a>
            <a routerLink="/demo15/" routerLinkActive="active">横切API</a>
            <div class="group-title">第 3 章 </div>
            <a routerLink="/demo16/" routerLinkActive="active">组件封装</a>
        </div>
      </nav>
      <main class="main">
        <div class="main-item">
          <router-outlet />
        </div>
      </main>
    </div>
  `,
})
export class App {}
