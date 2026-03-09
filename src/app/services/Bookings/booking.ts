import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Booking } from '../../models/booking.model';
@Injectable({
  providedIn: 'root',
})
export class ServiceBooking {
  private apiUrl = 'http://localhost:3000/bookings';
  constructor(private http: HttpClient) { }
  getAllBookings(): Observable<Booking[]> {
    return this.http.get<Booking[]>(this.apiUrl);
  }
  addBooking(booking: Booking): Observable<Booking> {
    return this.http.post<Booking>(this.apiUrl, booking);
  }
  deleteBooking(bookingId: string | number): Observable<Booking> {
    return this.http.delete<Booking>(`${this.apiUrl}/${bookingId}`);
  }
}
