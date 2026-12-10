import {Component, inject, Injectable, InjectionToken, signal, input } from '@angular/core';
import { LOG, addLog } from '../log';
/**
 * 依赖注入
 * provideEnvironmentInitializer
 * 1. 读取配置
 * 2. 初始化
 * */


@Component({
  selector: 'component-comm',
  templateUrl: './html/component-initial.html'
})
export class ComponentComm {
  log = LOG;
  addLog = addLog;
}