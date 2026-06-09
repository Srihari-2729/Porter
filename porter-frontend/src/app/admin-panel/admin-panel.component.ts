import { Component, OnInit } from '@angular/core';
import { CommonModule, NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdminService } from '../services/admin.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-panel',
  standalone: true,
  imports: [CommonModule, FormsModule, NgIf, NgFor],
  templateUrl: './admin-panel.component.html',
  styleUrls: ['./admin-panel.component.css']
})
export class AdminPanelComponent implements OnInit {
  bikeBookings: any[] = [];
  truckBookings: any[] = [];
  packersBookings: any[] = [];
  intercityBookings: any[] = [];
  enterprises: any[] = [];
  drivers: any[] = [];
  bookings: any[] = []; // if you already display bookings

  newBooking: any = {}; // For add form
  tabs = ['Bike Bookings', 'Truck Bookings', 'Packers & Movers', 'Intercity Bookings'];
  activeTab = this.tabs[0];
  loading = true;
  error = '';

  constructor(private adminService: AdminService, private router: Router) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  // ✅ Load all bookings for dashboard
 loadDashboardData(): void {
  this.loading = true;

  Promise.all([
    this.adminService.getBikeBookings().toPromise().catch(err => { console.error('❌ Bike bookings failed:', err); return []; }),
    this.adminService.getTruckBookings().toPromise().catch(err => { console.error('❌ Truck bookings failed:', err); return []; }),
    this.adminService.getPackersBookings().toPromise().catch(err => { console.error('❌ Packers failed:', err); return []; }),
    this.adminService.getIntercityBookings().toPromise().catch(err => { console.error('❌ Intercity failed:', err); return []; }),
    this.adminService.getEnterprises().toPromise().catch(err => { console.error('❌ Enterprises failed:', err); return []; }),
    this.adminService.getDrivers().toPromise().catch(err => { console.error('❌ Drivers failed:', err); return []; })
  ])
    .then(([bikes, trucks, packers, intercity, enterpriseList, driverList]) => {
      this.bikeBookings = bikes || [];
      this.truckBookings = trucks || [];
      this.packersBookings = packers || [];
      this.intercityBookings = intercity || [];
      this.enterprises = enterpriseList || [];
      this.drivers = driverList || [];
      this.loading = false;
    })
    .catch((err: any) => {
      console.error('Error loading data:', err);
      this.error = 'Failed to load admin data';
      this.loading = false;
    });
}


  // ✅ Add a new booking
  addBooking(type: string): void {
    let addCall;

    switch (type) {
      case 'bike':
        addCall = this.adminService.addBikeBooking(this.newBooking);
        break;
      case 'truck':
        addCall = this.adminService.addTruckBooking(this.newBooking);
        break;
      case 'packers':
        addCall = this.adminService.addPackersBooking(this.newBooking);
        break;
      case 'intercity':
        addCall = this.adminService.addIntercityBooking(this.newBooking);
        break;
      default:
        return;
    }

    addCall.subscribe({
      next: () => {
        alert(`${type} booking added successfully!`);
        this.newBooking = {};
        this.loadDashboardData();
      },
      error: (err: any) => {
        console.error(`Error adding ${type} booking:`, err);
      }
    });
  }

  // ✅ Delete a booking
  deleteBooking(type: string, id: number): void {
    if (!confirm('Are you sure you want to delete this booking?')) return;

    let deleteCall;

    switch (type) {
      case 'bike':
        deleteCall = this.adminService.deleteBikeBooking(id);
        break;
      case 'truck':
        deleteCall = this.adminService.deleteTruckBooking(id);
        break;
      case 'packers':
        deleteCall = this.adminService.deletePackersBooking(id);
        break;
      case 'intercity':
        deleteCall = this.adminService.deleteIntercityBooking(id);
        break;
      case 'enterprise':
        deleteCall = this.adminService.deleteEnterprise(id);
        break;
      case 'driver':
        deleteCall = this.adminService.deleteDriver(id);
        break;
      default:
        return;
    }

    deleteCall.subscribe({
      next: () => {
        alert(`${type} booking deleted successfully!`);
        this.loadDashboardData();
      },
      error: (err: any) => {
        console.error(`Error deleting ${type} booking:`, err);
      }
    });
  }

  deleteEnterprise(id: number) {
  if (confirm('Are you sure you want to delete this enterprise?')) {
    this.adminService.deleteEnterprise(id).subscribe({
      next: () => {
        alert('Enterprise deleted successfully');
        this.loadDashboardData(); // refresh the list
      },
      error: (err) => {
        console.error('Error deleting enterprise:', err);
        alert('Failed to delete enterprise');
      }
    });
  }
}

deleteDriver(id: number) {
  if (confirm('Are you sure you want to delete this driver?')) {
    this.adminService.deleteDriver(id).subscribe({
      next: () => {
        alert('Driver deleted successfully');
        this.loadDashboardData(); // refresh the list
      },
      error: (err) => {
        console.error('Error deleting driver:', err);
        alert('Failed to delete driver');
      }
    });
  }
}


  // ✅ Logout
  logout(): void {
    sessionStorage.removeItem('access_token');
    this.router.navigate(['/login']);
  }
}
