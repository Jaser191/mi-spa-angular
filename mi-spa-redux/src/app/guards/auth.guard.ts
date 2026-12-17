// Punto 1: Guard que verifica usando AuthService si el usuario está logueado
import { Injectable } from '@angular/core';
import { CanActivate } from '@angular/router';
import { AuthServiceBase } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(private authService: AuthServiceBase) {}

  canActivate(): boolean {
    return this.authService.isLoggedIn();
  }
}
