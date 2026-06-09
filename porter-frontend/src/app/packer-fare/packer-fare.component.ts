import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-packers-fare',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './packer-fare.component.html',
  styleUrls: ['./packer-fare.component.css']
})
export class PackersFareComponent implements OnInit {
  pickup = '';
  drop = '';
  phone = '';
  shifting_date = '';
  price = 0;
  successMsg = '';
  errorMsg = '';
  name = '';
  description = '';

  constructor(private route: ActivatedRoute, private http: HttpClient, private router: Router) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.pickup = params['pickup'] || '';
      this.drop = params['drop'] || '';
      this.phone = params['phone'] || '';
      this.shifting_date = params['shifting_date'] || '';
      this.price = params['price'] || 0;
    });
  }

  bookPackers(): void {
    const token = sessionStorage.getItem('access_token');
    if (!token) {
      alert('❌ Please login to book Packers & Movers!');
      this.router.navigate(['/login'], { queryParams: { returnUrl: this.router.url } });
      return;
    }

    const bookingData = {
      pickup: this.pickup,
      drop: this.drop,
      phone: this.phone,
      shifting_date: this.shifting_date,
      price: this.price
    };

    const headers = { 'Authorization': `Token ${token}` }; // Django Token auth

    this.http.post('http://127.0.0.1:8000/api/packers/bookings/', bookingData, { headers })
      .subscribe({
        next: () => {
          this.successMsg = '✅ Packers booking confirmed successfully!';
          this.errorMsg = '';
          setTimeout(() => this.router.navigate(['/packers']), 2000);
        },
        error: err => {
          console.error('Booking error:', err);
          if (err.status === 401 || err.status === 403) {
            alert('❌ Unauthorized! Please login again.');
            this.router.navigate(['/login'],{ queryParams: { returnUrl: this.router.url } });
          } else {
            this.errorMsg = '❌ Something went wrong. Please check your inputs.';
            this.successMsg = '';
          }
        }
      });
  }
}
