import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs'
import {Trip} from '../../models/trip.model'

@Injectable({
  providedIn: 'root',
})
export class ServiceTrips {
  private apiUrl = 'http://localhost:3000/trips';
  constructor(private http: HttpClient) {}
  getTrips(): Observable<Trip[]> {
    console.log("I am here")
    return this.http.get<Trip[]>(`${this.apiUrl}`);
  }
  deleteTrip(id: string): Observable<void> {
  return this.http.delete<void>(`${this.apiUrl}/${id}`);
}
  getTripById(id: string): Observable<Trip> {
    return this.http.get<Trip>(`${this.apiUrl}/${id}`);
  }
  updateTrip(trip: Trip): Observable<Trip> {
  return this.http.put<Trip>(`${this.apiUrl}/${trip.id}`, trip);
}
addTrip(trip: Trip): Observable<Trip> {
  return this.http.post<any>(this.apiUrl, trip);
}

}
