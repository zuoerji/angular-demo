import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { JsonPipe } from '@angular/common';
/**
 * navigateByUrl: 一步到位
 * 
 * navigate: 传参数
 * 
 * http://localhost:3003/demo12/22
 * 
 * 
*/

@Component({
  selector: 'component-comm',
  imports: [RouterLink, RouterLinkActive, JsonPipe],
  templateUrl: './html/component-navigateByUrl.html',
  styleUrl: './html/css/index.css',
})
export class ComponentComm {
  router = inject(Router);
  route = inject(ActivatedRoute);

  paramMap = toSignal(this.route.paramMap, { initialValue: null });
  queryParamMap = toSignal(this.route.queryParamMap, { initialValue: null });

  goId() {
    // this.router.navigateByUrl('/demo12/22');
    // createUrlTree
    const tree = this.router.createUrlTree(['/demo12',22], {
      queryParams: { page: 1 }
    });
    this.router.navigateByUrl(tree);
  }
  goQuery() {
    this.router.navigateByUrl('/demo12?page=2#top');
  }

  callback() {
    this.router.navigateByUrl('/demo12');
  }
  callbackRoot() {
    this.router.navigateByUrl('/');
  }
}