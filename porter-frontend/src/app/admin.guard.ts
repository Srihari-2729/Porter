import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AdminGuard implements CanActivate {
  constructor(private router: Router) {}

  canActivate(): boolean {
    const isAdmin = sessionStorage.getItem('is_admin') === 'true';
    const token = sessionStorage.getItem('access_token');

    if (!token) {
      // Not logged in → redirect to login
      this.router.navigate(['/login']);
      return false;
    }

    if (!isAdmin) {
      // Logged in but NOT admin → redirect to user interface
      this.router.navigateByUrl('/');
      return false;
    }

    // Admin → allow access
    return true;
  }
}
