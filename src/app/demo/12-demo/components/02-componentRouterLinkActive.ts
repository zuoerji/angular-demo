import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
/**
 * routerLinkActive
 * 1. routerLinkActive="类名" <a routerLinkActive="active">xxx</a>
 * 2. routerLinkActiveOptions -> { exact: true } 精准匹配(demo12/12)
 * 3. isActive 读取激活状态(true/false)
 * 
*/

@Component({
  selector: 'component-comm',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './html/component-router-link-active.html',
  styleUrl: './html/css/index.css',
})
export class ComponentComm {
  routerLinks = ['/demo12','34']
}