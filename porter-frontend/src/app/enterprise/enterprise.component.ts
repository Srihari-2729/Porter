import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../service/auth.service';

@Component({
  selector: 'app-enterprise',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './enterprise.component.html',
  styleUrls: ['./enterprise.component.css']
})
export class EnterpriseComponent {
  name: string = '';
  company_name: string = '';
  phone_number: string = '';
  email: string = '';

  successMsg: string = '';
  errorMsg: string = '';

  menuOpen = false;
  loggedIn: boolean = false;
  user:any = null;
  profileOpen = false;
  showProfile = false;

  constructor(private http: HttpClient,private authService: AuthService,private router: Router) {}

  ngOnInit() {
    // Subscribe to login state changes
    this.authService.loggedIn$.subscribe(status => {
      this.loggedIn = status;
      if (status) {
        this.loadProfile();
      } else {
        this.user = null;
        this.showProfile = false;
      }
    });

    // Initial login state
    this.loggedIn = this.authService.isLoggedIn();
    if (this.loggedIn) {
      this.loadProfile();
    }
  }


  logout() {
    this.authService.logout();
    this.profileOpen = false;
    this.router.navigate(['/']); // stay on homepage
    this.showProfile = false;
  }

  loadProfile() {
    this.authService.getProfile().subscribe({
      next: (res) => {
        this.user = res;  // store user details
      },
      error: (err) => {
        console.error('Failed to fetch profile:', err);
        // maybe token expired → logout
        this.logout();
      }
    });
  }

  toggleProfile() {
    this.profileOpen = !this.profileOpen;
  }

  submitEnterprise(event: Event) {
    event.preventDefault(); // prevent page reload
    console.log(this.name, this.company_name, this.phone_number, this.email);

    const payload = {
      name: this.name,
      company_name: this.company_name,
      phone_number: this.phone_number,
      email: this.email
    };

    // Replace with your backend URL
    this.http.post('http://127.0.0.1:8000/api/enterprise/create/', payload)
      .subscribe({
        next: (res) => {
          console.log('Enterprise submitted:', res);
          alert('Form submitted successfully!');
          // Clear form
          this.name = '';
          this.company_name = '';
          this.phone_number = '';
          this.email = '';
        },
        error: (err) => {
          console.error('Error:', err);
          alert('Failed to submit form.');
        }
      });
  }
}
