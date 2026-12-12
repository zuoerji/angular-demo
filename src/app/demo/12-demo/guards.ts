import { signal } from "@angular/core";
import type { CanActivateFn } from '@angular/router'

export const isLoggedIn = signal(false);

export const loginGuard: CanActivateFn = () => isLoggedIn();
