import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-truck-fare',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './truck-fare.component.html',
  styleUrls: ['./truck-fare.component.css']
})
export class TruckFareComponent implements OnInit {
  pickup = '';
  drop = '';
  name = '';
  phone = '';
  description = '';
  price = 0;
  successMsg = '';
  errorMsg = '';


  locations = [
    'Banjara Hills', 'Hitech City', 'Gachibowli', 'Secunderabad',
    'Miyapur', 'Kukatpally', 'Ameerpet', 'LB Nagar', 'Malkajgiri', 'Begumpet'
  ];
  
  allVehicles = [
    {
      name: '3 Wheeler',
      imageSrc: 'img2.png',
      fareMatrix: {
        'Banjara Hills': { 'Hitech City': 500, 'Gachibowli': 600, 'Secunderabad': 450 },
        'Hitech City': { 'Banjara Hills': 500, 'Gachibowli': 400, 'Secunderabad': 550 },
        'Gachibowli': { 'Banjara Hills': 600, 'Hitech City': 400, 'Secunderabad': 500 },
        'Secunderabad': { 'Banjara Hills': 450, 'Hitech City': 550, 'Gachibowli': 500 },
        'Miyapur': { 'LB Nagar': 600, 'Begumpet': 700 },
        'Kukatpally': { 'Ameerpet': 500, 'Malkajgiri': 400 },
        'Ameerpet': { 'Kukatpally': 500 },
        'LB Nagar': { 'Miyapur': 600 },
        'Malkajgiri': { 'Kukatpally': 400 },
        'Begumpet': { 'Miyapur': 700 }
      }
    },
    {
      name: 'Tata Ace',
      imageSrc: 'img1.png',
      fareMatrix: {
        'Banjara Hills': { 'Hitech City': 550, 'Gachibowli': 650, 'Secunderabad': 500 },
        'Hitech City': { 'Banjara Hills': 550, 'Gachibowli': 450, 'Secunderabad': 600 },
        'Gachibowli': { 'Banjara Hills': 650, 'Hitech City': 450, 'Secunderabad': 550 },
        'Secunderabad': { 'Banjara Hills': 500, 'Hitech City': 600, 'Gachibowli': 550 },
        'Miyapur': { 'LB Nagar': 650, 'Begumpet': 750 },
        'Kukatpally': { 'Ameerpet': 550, 'Malkajgiri': 450 },
        'Ameerpet': { 'Kukatpally': 550 },
        'LB Nagar': { 'Miyapur': 650 },
        'Malkajgiri': { 'Kukatpally': 450 },
        'Begumpet': { 'Miyapur': 750 }
      }
    },
    {
      name: 'Tata 407',
      imageSrc: 'https://nest-platform-assets.porter.in/Pickup_8ft_cd75c39294/Pickup_8ft_cd75c39294.svg',
      fareMatrix: {
        'Banjara Hills': { 'Hitech City': 800, 'Gachibowli': 900, 'Secunderabad': 850 },
        'Hitech City': { 'Banjara Hills': 800, 'Gachibowli': 750, 'Secunderabad': 900 },
        'Gachibowli': { 'Banjara Hills': 900, 'Hitech City': 750, 'Secunderabad': 850 },
        'Secunderabad': { 'Banjara Hills': 850, 'Hitech City': 900, 'Gachibowli': 850 },
        'Miyapur': { 'LB Nagar': 900, 'Begumpet': 1000 },
        'Kukatpally': { 'Ameerpet': 850, 'Malkajgiri': 800 },
        'Ameerpet': { 'Kukatpally': 850 },
        'LB Nagar': { 'Miyapur': 900 },
        'Malkajgiri': { 'Kukatpally': 800 },
        'Begumpet': { 'Miyapur': 1000 }
      }
    },
    {
      name: 'Mahindra LoadKing',
      imageSrc: 'https://nest-platform-assets.porter.in/Tata_407_42a7c08fd5/Tata_407_42a7c08fd5.svg',
      fareMatrix: {
        'Banjara Hills': { 'Hitech City': 850, 'Gachibowli': 950, 'Secunderabad': 900 },
        'Hitech City': { 'Banjara Hills': 850, 'Gachibowli': 800, 'Secunderabad': 950 },
        'Gachibowli': { 'Banjara Hills': 950, 'Hitech City': 800, 'Secunderabad': 900 },
        'Secunderabad': { 'Banjara Hills': 900, 'Hitech City': 950, 'Gachibowli': 900 },
        'Miyapur': { 'LB Nagar': 950, 'Begumpet': 1050 },
        'Kukatpally': { 'Ameerpet': 900, 'Malkajgiri': 850 },
        'Ameerpet': { 'Kukatpally': 900 },
        'LB Nagar': { 'Miyapur': 950 },
        'Malkajgiri': { 'Kukatpally': 850 },
        'Begumpet': { 'Miyapur': 1050 }
      }
    },
    {
      name: 'Eicher 10ft',
      imageSrc: 'https://nest-platform-assets.porter.in/Tata_407_42a7c08fd5/Tata_407_42a7c08fd5.svg',
      fareMatrix: {
        'Banjara Hills': { 'Hitech City': 900, 'Gachibowli': 1000, 'Secunderabad': 950 },
        'Hitech City': { 'Banjara Hills': 900, 'Gachibowli': 850, 'Secunderabad': 1000 },
        'Gachibowli': { 'Banjara Hills': 1000, 'Hitech City': 850, 'Secunderabad': 950 },
        'Secunderabad': { 'Banjara Hills': 950, 'Hitech City': 1000, 'Gachibowli': 950 },
        'Miyapur': { 'LB Nagar': 1000, 'Begumpet': 1100 },
        'Kukatpally': { 'Ameerpet': 950, 'Malkajgiri': 900 },
        'Ameerpet': { 'Kukatpally': 950 },
        'LB Nagar': { 'Miyapur': 1000 },
        'Malkajgiri': { 'Kukatpally': 900 },
        'Begumpet': { 'Miyapur': 1100 }
      }
    },
    {
      name: 'Tata LPT',
      imageSrc: 'https://nest-platform-assets.porter.in/Pickup_9ft_4bad1ac2c1/Pickup_9ft_4bad1ac2c1.svg',
      fareMatrix: {
        'Banjara Hills': { 'Hitech City': 950, 'Gachibowli': 1050, 'Secunderabad': 1000 },
        'Hitech City': { 'Banjara Hills': 950, 'Gachibowli': 900, 'Secunderabad': 1050 },
        'Gachibowli': { 'Banjara Hills': 1050, 'Hitech City': 900, 'Secunderabad': 1000 },
        'Secunderabad': { 'Banjara Hills': 1000, 'Hitech City': 1050, 'Gachibowli': 1000 },
        'Miyapur': { 'LB Nagar': 1050, 'Begumpet': 1150 },
        'Kukatpally': { 'Ameerpet': 1000, 'Malkajgiri': 950 },
        'Ameerpet': { 'Kukatpally': 1000 },
        'LB Nagar': { 'Miyapur': 1050 },
        'Malkajgiri': { 'Kukatpally': 950 },
        'Begumpet': { 'Miyapur': 1150 }
      }
    }
  ];


  selectedVehicle = this.allVehicles[0];

  constructor(private route: ActivatedRoute, private http: HttpClient, private router: Router) {}


selectVehicle(vehicle: any) {
  this.selectedVehicle = vehicle;
  this.updatePrice();
}

getVehicleFare(vehicle: any): number | string {
  const matrix = vehicle.fareMatrix as Record<string, Record<string, number>>;
  if (matrix[this.pickup]?.[this.drop] != null) {
    return matrix[this.pickup][this.drop];
  }
  return 'N/A';
}
  

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.pickup = params['pickup'] || '';
      this.drop = params['drop'] || '';
      this.name = params['name'] || '';
      this.phone = params['phone'] || '';
      this.description = params['description'] || '';
      this.updatePrice();
      const selectedName = params['selectedVehicleName'];
      if (selectedName) {
        const vehicle = this.allVehicles.find(v => v.name === selectedName);
        if (vehicle) this.selectedVehicle = vehicle;
      }
      this.updatePrice();
    });
  }
  updatePrice(): void {
    const matrix: any = this.selectedVehicle.fareMatrix;
    if (matrix?.[this.pickup]?.[this.drop]) {
      this.price = matrix[this.pickup][this.drop];
    } else {
      this.price = 1000;
    }
  }

  bookTruck(): void {
    // Check if user is logged in
    const token = sessionStorage.getItem('access_token');
    if (!token) {
      alert('❌ Please login to book a Truck!');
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

    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Token ${token}`
    });

    this.http.post('http://127.0.0.1:8000/api/truck-bookings/bookings/', bookingData, { headers })
      .subscribe({
        next: () => {
          this.successMsg = '✅ Truck booking confirmed successfully!';
          this.errorMsg = '';
          setTimeout(() => this.router.navigate(['/truck']), 2000);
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
