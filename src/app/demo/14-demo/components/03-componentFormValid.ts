import { Component, signal } from '@angular/core';
import { form, FormField, minLength, required, submit, validateHttp, email, validate } from '@angular/forms/signals';
import { JsonPipe } from '@angular/common';
/**
 * 表单校验
 * 1. required: 必填 [重要]
 * 2. minLength: 最小长度
 * 3. email: 邮件格式
 * 4. validate: 自定义校验 [重要]
 *
 * username: 用户名
 *    1. 必填
 *    2. 最少 3 个字符
 * email: 邮箱
 *    1. 邮箱规则
 * note: 备注
 *    1. 自定义校验
 * 
 * errorSummary: 整体的报错信息
 * 
 * submit:
 *  1. action: 必填,校验通过之后
 *  2. onInvalid: 可选, 验证不通过
*/

@Component({
  selector: 'component-comm',
  imports: [FormField, JsonPipe],
  templateUrl: './html/component-valid.html'
})
export class ComponentComm {
  submitResult = signal('还没提交')
  model = signal({
    username: '',
    email: '',
    note: ''
  })
  f = form(this.model,(path) => {
    // path: 拿到 model
    required(path.username, { message: '用户名必填' });
    minLength(path.username, 3, { message: '至少 3 个字符' });
    email(path.email, { message: '邮箱格式不对' });
    validate(path.note, ({ value })=> 
      // 如果 return undefined 就是验证通过,否则就是不通过
      value().includes('广告') ? { kind: 'span' , message:'备注里面不能出现广告' } : undefined
    )
  })  

  async goSubmit() {
    await submit(this.f, {
      action: async () => {
        this.submitResult.set(`提交成功:${this.model().username}`);
        // 注意: return undefined 的意思是,没问题
        // 可能在验证通过之后还需要做其他事情,就可以在这里面处理
        // 1. 发请求, 2. 做其他的一些成功校验之后的事情
        return undefined;
      },
      onInvalid: ()=> this.submitResult.set('校验没通过,submit 拦下来了')
    })
  }
}