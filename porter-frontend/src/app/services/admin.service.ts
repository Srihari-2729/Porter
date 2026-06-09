import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private baseUrl = 'http://127.0.0.1:8000/api';

  constructor(private http: HttpClient) {}

  private getAuthHeaders(): HttpHeaders {
    const token = sessionStorage.getItem('access_token');
    return new HttpHeaders({
      'Authorization': token ? `Token ${token}` : '',
      'Content-Type': 'application/json'
    });
  }

  // ✅ BIKE BOOKINGS
  getBikeBookings(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/bike-bookings/admin/bookings/`, { headers: this.getAuthHeaders() });
  }

  addBikeBooking(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/bike-bookings/admin/bookings/`, data, { headers: this.getAuthHeaders() });
  }

  deleteBikeBooking(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/bike-bookings/admin/bookings/${id}/`, { headers: this.getAuthHeaders() });
  }

  // ✅ TRUCK BOOKINGS
  getTruckBookings(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/truck-bookings/admin/bookings/`, { headers: this.getAuthHeaders() });
  }

  addTruckBooking(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/truck-bookings/admin/bookings/`, data, { headers: this.getAuthHeaders() });
  }

  deleteTruckBooking(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/truck-bookings/admin/bookings/${id}/`, { headers: this.getAuthHeaders() });
  }

  // ✅ PACKERS BOOKINGS
  getPackersBookings(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/packers/admin/bookings/`, { headers: this.getAuthHeaders() });
  }

  addPackersBooking(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/packers/admin/bookings/`, data, { headers: this.getAuthHeaders() });
  }

  deletePackersBooking(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/packers/admin/bookings/${id}/`, { headers: this.getAuthHeaders() });
  }

  // ✅ INTERCITY BOOKINGS
  getIntercityBookings(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/admin/intercity/bookings/`, { headers: this.getAuthHeaders() });
  }

  addIntercityBooking(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/admin/intercity/bookings/`, data, { headers: this.getAuthHeaders() });
  }

  deleteIntercityBooking(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/admin/intercity/bookings/${id}/`, { headers: this.getAuthHeaders() });
  }

  // Get all enterprises
  getEnterprises(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/enterprises/`);
  }

  addEnterprise(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/enterprises/`, data);
  }

  deleteEnterprise(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/enterprises/${id}/`);
  }

  // ---------------------------------------------
  // 👷 DRIVER PARTNERS
  // ---------------------------------------------
  getDrivers(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/drivers/`);
  }

  addDriver(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/drivers/`, data);
  }

  deleteDriver(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/drivers/${id}/`);
  }

  
}
