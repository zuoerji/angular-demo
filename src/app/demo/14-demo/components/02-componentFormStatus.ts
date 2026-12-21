import { Component, signal } from '@angular/core';
import { form, FormField, required, validateHttp } from '@angular/forms/signals';
import { JsonPipe } from '@angular/common';
import { ResultResponse, CheckName } from '../../../../../shared/types';
/**
 * 表单状态
 * 1. 整个表单
 *  校验是否通过
 *  1. valid(): 校验是否通过(boolean)
 *  2. invalid(): 是否存在校验错误(boolean)
 * 
 * 2. 表单单元
 *  1. 当前值: value()
 *  2. 进行中: pending()
 *  3. 错误信息: errors()
 *  4. 是否聚焦: touched()
 *  5. 是否被改动: dirty()
 *  6. 是否被禁用: disabled()
*/

@Component({
  selector: 'component-comm',
  imports: [FormField, JsonPipe],
  templateUrl: './html/component-status.html'
})
export class ComponentComm {
  model = signal({ name: '张三' });
  f = form(this.model, (path) => {
    // path: model -> path.name : '张三'
    required(path.name, { message: '名字不能为空' });
    validateHttp<string, ResultResponse<CheckName>>(path.name, {
      request: ({ value }) => {
        // value: 用户输入的最新 value
        const name = value();
        console.log(name,'===name====')
        return `/api/check-username?name=${name}`;
      },
      onSuccess: (res) => res.data.available ? undefined : { kind: 'taken', message: '这个名字被占用' },
      onError: () => ({kind: 'server', message: "服务器出错"})
    })
  });

}