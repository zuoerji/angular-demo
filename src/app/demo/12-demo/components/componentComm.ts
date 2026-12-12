import { Component, inject, input, signal } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
/**
 * 路由内容占位符
 * RouterOutlet
 * 
*/


@Component({
  selector: 'panel-page',
  template: `
    <div class="lab">
      <div class="lab-title">子路由 panel</div>
      <p>参数: {{ tab() }}</p>
    </div>
  `
})
export class PanelPage {
  tab = input('无')
}

@Component({
  selector: 'item-page',
  template: `
    <div class="lab">
      <div class="lab-title">子路由 item</div>
      <p>参数: {{ id() }}</p>
    </div>
  `
})
export class ItemPage {
  id = input(0)
}

@Component({
  selector: 'component-comm',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './html/component-comm.html',
  styleUrl: './html/css/index.css',
})
export class ComponentComm {
  router = inject(Router);
  
  goChild() {
    this.router.navigateByUrl('/demo12/panel/ok');
  }
}