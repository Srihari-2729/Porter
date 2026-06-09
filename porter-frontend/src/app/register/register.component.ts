import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  email: string = '';
  password: string = '';
  name: string = '';
  phone_number: string = '';

  constructor(private http: HttpClient, private router: Router) {}

  registerUser() {
    const body = {
      email: this.email,
      password: this.password,
      name: this.name,
      phone_number: this.phone_number
    };

    this.http.post('http://127.0.0.1:8000/api/users/register/', body)
      .subscribe({
        next: () => {
          alert('Registration successful!');
          this.router.navigate(['/login']);
        },
        error: (err) => {
          console.error(err);
          alert('Registration failed!');
        }
      });
  }
}
