import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-intercity-fare',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './intercity-fare.component.html',
  styleUrls: ['./intercity-fare.component.css']
})
export class IntercityFareComponent {
  pickup_pincode: string = '';
  drop_pincode: string = '';
  phone_number: string = '';
  description: string = '';
  successMsg: string = '';
  errorMsg: string = '';

  constructor(private router: Router, private http: HttpClient) {
    const nav = this.router.getCurrentNavigation();
    if (nav?.extras.state) {
      const state = nav.extras.state as any;
      this.pickup_pincode = state.pickup_pincode;
      this.drop_pincode = state.drop_pincode;
      this.phone_number = state.phone_number;
      this.description = state.description;
    }
  }

  bookNow() {
  const token = sessionStorage.getItem('access_token');
  if (!token) {
    alert('❌ Please login to book an intercity ride!');
    this.router.navigate(['/login'], { queryParams: { returnUrl: '/intercity-fare' } });
    return;
  }

  const booking = {
    pickup_pincode: this.pickup_pincode,
    drop_pincode: this.drop_pincode,
    phone_number: this.phone_number,
    description: this.description
  };

  const headers = { 'Authorization': `Token ${token}` };

  this.http.post('http://127.0.0.1:8000/api/intercity/bookings/', booking, { headers })
    .subscribe({
      next: () => {
        this.successMsg = '✅ Intercity booking confirmed successfully!';
        this.errorMsg = '';
        setTimeout(() => this.router.navigate(['/intercity']), 2000);
      },
      error: err => {
        console.error('Booking error:', err);
        if (err.status === 401) {
          alert('❌ Unauthorized! Please login again.');
          this.router.navigate(['/login']);
        } else {
          this.errorMsg = '❌ Something went wrong. Please check your inputs.';
          this.successMsg = '';
        }
      }
    });
}

}
