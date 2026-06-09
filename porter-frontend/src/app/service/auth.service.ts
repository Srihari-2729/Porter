import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private loggedInSubject = new BehaviorSubject<boolean>(!!sessionStorage.getItem('access_token'));
  loggedIn$ = this.loggedInSubject.asObservable();

  private apiUrl = 'http://127.0.0.1:8000/api/users/'; // base API URL

  constructor(private http: HttpClient) {}

  // Call this on login
  loginUser(credentials: any): Observable<any> {
  return this.http.post(`${this.apiUrl}login/`, credentials);
}

handleLoginResponse(response: any) {
  // Store token and user info
  sessionStorage.setItem('access_token', response.token);

  if (response.user && response.user.id) {
    sessionStorage.setItem('userId', response.user.id.toString());
  }

  this.loggedInSubject.next(true);
}


  // Call this on logout
  logout() {
    sessionStorage.removeItem('access_token');
    this.loggedInSubject.next(false);
  }

  // Get current login status
  isLoggedIn(): boolean {
    return this.loggedInSubject.value;
  }

  // Get user profile from backend
  getProfile(): Observable<any> {
    const token = sessionStorage.getItem('access_token');
    if (!token) {
      throw new Error('No token found');
    }

    const headers = new HttpHeaders({
      'Authorization': `Token ${token}`
    });

    return this.http.get(`${this.apiUrl}profile/`, { headers });
  }

}
