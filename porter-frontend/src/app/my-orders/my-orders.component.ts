import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-my-orders',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './my-orders.component.html',
  styleUrls: ['./my-orders.component.css']
})
export class MyOrdersComponent implements OnInit {
  orders: any[] = [];

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit() {
    this.loadOrders();
  }

  loadOrders() {
    const token = sessionStorage.getItem('access_token');

    if (!token) {
      console.error('No token found — user not logged in.');
      return;
    }

    const headers = new HttpHeaders({
      'Authorization': `Token ${token}`
    });

    this.http.get<any[]>('http://127.0.0.1:8000/api/orders/', { headers }).subscribe({
      next: (data) => {
        console.log('Fetched orders:', data);
        this.orders = data;
      },
      error: (err) => {
        console.error('Error fetching orders:', err);
      }
    });
  }

  viewOrder(order: any) {
    alert(`Viewing details for order ID: ${order.id}`);
  }

  cancelOrder(orderId: number) {
    const token = sessionStorage.getItem('access_token');
    const headers = new HttpHeaders({
      'Authorization': `Token ${token}`
    });

    if (confirm('Are you sure you want to cancel this order?')) {
      this.http.delete(`http://127.0.0.1:8000/api/orders/${orderId}/`, { headers }).subscribe({
        next: () => {
          this.orders = this.orders.filter(o => o.id !== orderId);
          alert('Order cancelled successfully.');
        },
        error: (err) => {
          console.error('Error cancelling order:', err);
        }
      });
    }
  }

  reorder(order: any) {
  console.log("Reordering:", order);

  // Decide which route to go based on serviceType
  if (order.serviceType === 'packers') {
    this.router.navigate(['/packers-fare'], {
      queryParams: {
        pickup: order.pickup,
        drop: order.drop,
        phone: order.phone || '',
        shifting_date: new Date().toISOString().split('T')[0], // today's date as default
        price: order.fare
      }
    });
  }

  else if (order.serviceType === 'truck') {
    this.router.navigate(['/truck-fare'], {
      queryParams: {
        pickup: order.pickup,
        drop: order.drop,
        price: order.fare
      }
    });
  }

  else if (order.serviceType === 'bike') {
    this.router.navigate(['/bike-fare'], {
      queryParams: {
        pickup: order.pickup,
        drop: order.drop,
        price: order.fare
      }
    });
  }

  else if (order.serviceType === 'intercity') {
    this.router.navigate(['/intercity-fare'], {
      queryParams: {
        pickup: order.pickup,
        drop: order.drop,
        date: new Date().toISOString().split('T')[0],
        price: order.fare
      }
    });
  }

  else {
    alert('⚠️ Unknown service type. Cannot reorder.');
  }
}

}
