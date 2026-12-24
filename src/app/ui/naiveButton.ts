import { Component } from '@angular/core';
import { MatButton } from '@angular/material/button';

/**
 * 
 * MatButton / MatButtonModule 
 * MatButton: 包含基础 按钮
 * MatButtonModule: 全部功能
 * 
*/
@Component({
  selector: 'naive-button',
  imports: [MatButton],
  template: `<button matButton="filled"><ng-content /></button>`
})
export class NaiveButton {}
