import {Component, LOCALE_ID, inject, signal } from '@angular/core';
import { CurrencyPipe, DatePipe, DecimalPipe,PercentPipe, registerLocaleData } from '@angular/common';

import localDe from '@angular/common/locales/de';
import localJa from '@angular/common/locales/ja';
import localZh from '@angular/common/locales/zh';

registerLocaleData(localDe, 'de-De');
registerLocaleData(localJa, 'ja-JP');
registerLocaleData(localZh, 'zh-Hans');

/**
 * 国际化-Pipe
 * 日期|数字123,123
 * 
 * 1. 全局变量 (当前是中文还是英文)
 * 2. json对象
 * */


@Component({
    selector: 'component-comm',
    imports: [DatePipe, DecimalPipe],
    templateUrl: './html/component-language.html',
    styleUrl: './css/index.css',
})
export class ComponentComm {
  locale = signal('en-US');
  locales = [
    { id: 'en-US', label: 'en-US 英语' },
    { id: 'zh-Hans', label: 'zh-Hans 中文' },
    { id: 'de-DE', label: 'de-DE 德语' },
    { id: 'ja-JP', label: 'ja-JP 日语' },
  ];
  date = new Date();
  number = 1233456789;
}