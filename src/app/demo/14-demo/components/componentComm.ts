import { Component, signal } from '@angular/core';
import { ReactiveFormsModule,AbstractControl,ValidationErrors, FormGroup, FormControl, Validators } from '@angular/forms';
import { JsonPipe } from '@angular/common';
/**
 * FormGroup
 * 表单元素:
 *  1. username
 *    验证规则: 1. 必填 2. 不少于 3 位字符
 *  2. email
 *    验证规则: 1. 必填 2. 邮箱格式
 *  3. note
 *    验证规则: 1. 必填 2. 不能广告两个字
*/

@Component({
  selector: 'component-comm',
  imports: [JsonPipe, ReactiveFormsModule],
  templateUrl: './html/component-comm.html'
})
export class ComponentComm {
  submitResult = '还没提交';
  f = new FormGroup({
    username: new FormControl('', {
      validators: [Validators.required, Validators.minLength(3)],
    }),
    email: new FormControl('', {
      validators: [Validators.required, Validators.email],
    }),
    note: new FormControl('', {
      validators: [Validators.required, noSpam]
    })
  });
  goSubmit(){
    if (this.f.invalid) {
      // 校验没通过
      this.submitResult = '校验没过,被拦下来了';
      // 展示错误信息
      this.f.markAsTouched();
      return;
    }
    this.submitResult = `提交成功:${this.f.controls.username.value}`;
  }
}

// 自定义校验函数
function noSpam(control: AbstractControl): ValidationErrors | null {
  // 校验规则就是 如果出现广告 两个字,就报错 不能出现广告
  // 返回对象,说明报错,报错内容就是这个对象的内容
  // 返回 null | undefined 说明验证通过
  return control.value.includes('广告')
    ? { spam: '备注里面不能出现广告' }
    : null;
}
