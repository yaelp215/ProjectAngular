import { Component, OnInit ,ChangeDetectorRef} from '@angular/core';
import { ServiceTrips } from '../../services/Trips/service-trips'; 
import { Trip } from '../../models/trip.model';
import { CommonModule } from '@angular/common';
import {ServiceAuth} from '../../services/Auth/auth'
import {ServiceBooking} from '../../services/Bookings/booking'
import { RouterModule,Router } from '@angular/router'


@Component({
  selector: 'app-all-trips',
  standalone: true,
  imports: [CommonModule,RouterModule],
  templateUrl: './all-trips.html',
  styleUrl: './all-trips.css',
})
export class AllTrips implements OnInit{
  trips: Trip[] = [];
  bookings: any[] = [];
  constructor(private tripService: ServiceTrips,public authService: ServiceAuth,private bookingService: ServiceBooking,private router: Router,private cdr: ChangeDetectorRef,) {
    this.router.routeReuseStrategy.shouldReuseRoute = () => false;
  }
  ngOnInit(): void {
    this.tripService.getTrips().subscribe({
      next: (data) => {
        console.log('מה שחזר מהשרת:', data);
        this.trips = data; 
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('שגיאה בטעינת הטיולים', err);
      }
    });
    this.bookingService.getAllBookings().subscribe(data => {
       console.log('מה שחזר מהשרת:', data);
      this.bookings = data;
      this.cdr.detectChanges();
    });
    
  }
  hasBookings(tripId: string): boolean {
    return this.bookings.some(b => String(b.tripId) === String(tripId));
  }
  deleteTrip(id: string): void {
  if (this.hasBookings(id)) {
    alert('לא ניתן למחוק טיול עם נרשמים!');
    return;
  }

  if (confirm('האם את בטוחה שברצונך למחוק את הטיול?')) {
    this.tripService.deleteTrip(id).subscribe({
      next: () => {
        this.trips = this.trips.filter(t => t.id !== id);
        alert('הטיול נמחק בהצלחה!');
      },
      error: (err) => {
        console.error('שגיאה במחיקה:', err);
        alert('המחיקה נכשלה, נסי שוב מאוחר יותר.');
      }
    });
  }
}
navigateToEdit(id: string) {
  this.router.navigate(['/edit-trip', id]);
}
 
}


