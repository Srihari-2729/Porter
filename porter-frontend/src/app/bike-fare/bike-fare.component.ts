import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-bike-fare',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './bike-fare.component.html',
  styleUrls: ['./bike-fare.component.css']
})
export class BikeFareComponent implements OnInit {
  pickup = '';
  drop = '';
  name = '';
  phone = '';
  description = '';
  price = 0;
  successMsg = '';
  errorMsg = '';
  baseFare = 142.38;
  discount = 15;
  gst = 19.37;

  constructor(private route: ActivatedRoute, private http: HttpClient, private router: Router) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.pickup = params['pickup'] || '';
      this.drop = params['drop'] || '';
      this.name = params['name'] || '';
      this.phone = params['phone'] || '';
      this.description = params['description'] || '';
      this.price = params['price'] || 0;
    });
  }

  bookBike(): void {
    const token = sessionStorage.getItem('access_token');
    if (!token) {
      alert('❌ Please login to book a bike!');
      this.router.navigate(['/login'], { queryParams: { returnUrl: this.router.url } });
      return;
    }

    const bookingData = {
      pickup: this.pickup,
      drop: this.drop,
      name: this.name,
      phone: this.phone,
      description: this.description,
      price: this.price
    };

    const headers = { 'Authorization': `Token ${token}` }; // attach token

    this.http.post('http://127.0.0.1:8000/api/bike-bookings/bookings/', bookingData, { headers })
      .subscribe({
        next: () => {
          this.successMsg = '✅ Bike booking confirmed successfully!';
          this.errorMsg = '';
          setTimeout(() => this.router.navigate(['/bike']), 2000);
        },
        error: err => {
          console.error('Booking error:', err);
          if (err.status === 401 || err.status === 403) {
            alert('❌ Unauthorized! Please login again.');
            this.router.navigate(['/login'], { queryParams: { returnUrl: this.router.url } });
          } else {
            this.errorMsg = '❌ Something went wrong. Please check your inputs.';
            this.successMsg = '';
          }
        }
      });
  }
}
