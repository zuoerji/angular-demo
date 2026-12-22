import { Component, ErrorHandler, inject, signal } from '@angular/core';
import { ERROR_LOG } from '../../../error/errorHandler';
import { JsonPipe } from '@angular/common';
/**
 * 统一处理错误
 * 使用 依赖注入的形式
 * @injectable() | inject
 * 报错
 *  1. throw new Error()
 *  2. 调用函数收集错误
 * 
*/

@Component({
  selector: 'component-comm',
  imports: [JsonPipe],
  templateUrl: './html/component-error.html'
})
export class ComponentComm {
  count = signal(0)
  log = ERROR_LOG;
  handler = inject(ErrorHandler);

  throwHandler() {
    throw new Error('来自事件处理');
  }
  reportHandler() {
    this.handler.handleError(new Error('手动报错'));
  }
  add() {
    this.count.update(n => n + 1);
  }
}