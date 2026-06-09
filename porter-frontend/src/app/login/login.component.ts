import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  email: string = '';
  password: string = '';
  errormsg: string = '';

  returnUrl: string = '/'; // default redirect

  constructor(
    private http: HttpClient,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    // Capture returnUrl from query params
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/';
  }

  loginUser() {
    const payload = { email: this.email, password: this.password };
    this.http.post('http://127.0.0.1:8000/api/users/login/', payload)
      .subscribe({
        next: (res: any) => {
          // Store JWT token correctly
          sessionStorage.setItem('access_token', res.token);   // backend sends 'access'
          //localStorage.setItem('refresh_token', res.refresh); // optional
          sessionStorage.setItem('user_email', res.email);
          sessionStorage.setItem('is_admin', res.is_admin);
          sessionStorage.setItem('userId', res.user_id); // ✅ store user ID here

          this.errormsg = '';

          // Redirect to the original page after login
          console.log('Login response:', res);
          
          if (res.is_admin) {
            this.router.navigate(['/admin']);  // redirect to admin interface
          } else {
            this.router.navigateByUrl(this.returnUrl);  
          }
        },
        error: (err) => {
          console.error(err);
          this.errormsg = '⚠️ Login failed. Please check your credentials.';
        }
      });
  }

  goToRegister() {
    this.router.navigate(['/register']);
  }
}
