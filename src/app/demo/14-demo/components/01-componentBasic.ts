import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { JsonPipe } from '@angular/common';
/**
 * 基础表单
 * 1. 怎么使用
 * 2. 同步数据
 * 3. 怎么设置
 * 
 * 输入框: 
*/

@Component({
  selector: 'component-comm',
  imports: [FormField, JsonPipe],
  templateUrl: './html/component-basic.html'
})
export class ComponentComm {
  model = signal({ name: '张三' });
  f = form(this.model);

  changeName() {
    this.f.name().value.set('李四')
  }
  modelChangeName() {
    this.model.update( m => ({...m, name:'王五'}))
  }
}