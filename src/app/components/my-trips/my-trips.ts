import { Component, OnInit,ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ServiceTrips } from '../../services/Trips/service-trips';
import { ServiceBooking } from '../../services/Bookings/booking';
import {ServiceAuth} from '../../services/Auth/auth'
import { Trip } from '../../models/trip.model';

@Component({
  selector: 'app-my-trips',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './my-trips.html',
  styleUrl: './my-trips.css',
})
export class MyTrips implements OnInit {
  myTrips: Trip[] = [];
  isLoading: boolean = true;
  // תשתית: כשיהיה לוגין, נמשוך את ה-ID האמיתי מהסרביס של החברה שלך

  constructor(
    private tripService: ServiceTrips,
    private bookingService: ServiceBooking,
    private serviceAuth: ServiceAuth,
     private cdr: ChangeDetectorRef,
  ) { }
   currentUserId: string = '';
  ngOnInit(): void {
    const user = this.serviceAuth.getCurrentUser();
    if (user) {
    this.currentUserId = user.id;
    this.loadMyTrips();
  } else { 
    console.warn("No user found, redirecting...");
  }

  }
  loadMyTrips() {
    this.isLoading = true;
    this.bookingService.getAllBookings().subscribe({
      next: (allBookings) => {
        const myBookings = allBookings.filter(b => String(b.userId) === String(this.currentUserId));
        const myTripIds = myBookings.map(b => String(b.tripId));
         this.cdr.detectChanges();
        this.tripService.getTrips().subscribe(allTrips => {
          this.myTrips = allTrips.filter(trip => myTripIds.includes(String(trip.id)));
          this.isLoading = false;
          this.cdr.detectChanges();
        });
      },
      error: (err) => {
        console.error('שגיאה בטעינת הטיולים שלי', err);
        this.isLoading = false;
      }
    });
  }

}
