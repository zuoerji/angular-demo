

/**
 * 1. 日志存储
 * 2. 添加日志的方法
 * 
*/

import { signal } from "@angular/core";

export const LOG = signal<string[]>([]);

let instance = 0;

export function addLog(label: string) {
  const n = ++instance;
  LOG.update( l => [...l, `${n}:${label}`])
}