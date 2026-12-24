import { Component, viewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonToggleModule, MatButtonToggleGroup, MatButtonToggleChange  } from '@angular/material/button-toggle'
/**
 * 组件封装 
 * 1. 安装 @angular/material
 * 2. 使用
 * 3. 加样式: 在 angular.json 文件中 styles 添加配置
 *  "node_modules/@angular/material/prebuilt-themes/azure-blue.css"
 * 4. 在 index.html 中引入 icon
 *  <link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet" />
*/

@Component({
  selector: 'component-comm',
  imports: [MatButtonModule, MatIconModule, MatButtonToggleModule, MatButtonToggleGroup],
  templateUrl: './html/component-button.html',
})
export class ComponentComm {
  myToggle = viewChild.required('myToggle', {read: MatButtonToggleGroup });
  toggleHandle(event: MatButtonToggleChange) {
    console.log(event, '===event===')
  }
  onClick() {
    const group = this.myToggle();
    group.value = 'underline';
  }
}