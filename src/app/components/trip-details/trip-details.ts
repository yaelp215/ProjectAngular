import { Component,OnInit,ChangeDetectorRef } from '@angular/core';
import {ServiceBooking} from '../../services/Bookings/booking'
import { ServiceTrips } from '../../services/Trips/service-trips'; 
import { ActivatedRoute, Router , RouterModule } from '@angular/router';
import { CommonModule  } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {ServiceAuth}from '../../services/Auth/auth'
@Component({
  selector: 'app-trip-details',
imports: [CommonModule,FormsModule, RouterModule],
  templateUrl: './trip-details.html',
  styleUrl: './trip-details.css',
})
export class TripDetails implements OnInit {
  trip: any;
  tripBookings: any[] = [];
  numberOfPeople: number = 1;
  isUserRegistered: boolean = false; 
  constructor(
    private route: ActivatedRoute,
     private Route: Router,
    private tripService: ServiceTrips,
   private BookingService: ServiceBooking,
   private authService: ServiceAuth,
   private cdr: ChangeDetectorRef,
  ) {
      this.Route.routeReuseStrategy.shouldReuseRoute = () => false;
  }
  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    const currentUser = this.authService.getCurrentUser();
    if (id) {
      this.tripService.getTripById(id).subscribe(data => {
        this.trip = data;
         this.cdr.detectChanges();
      });
      this.BookingService.getAllBookings().subscribe(allBookings => {
        this.tripBookings = allBookings.filter(b => String(b.tripId) === String(id));
        if (currentUser) {
        this.isUserRegistered = this.tripBookings.some(b => String(b.userId) === String(currentUser.id));
      } else {
        this.isUserRegistered = false;
      }
         this.cdr.detectChanges();
      });
    }
  }
 onRegister() {
  const user = this.authService.getCurrentUser();
  if (user) {
    const currentUserID = user.id;
    const newBooking = {
      tripId: this.trip.id,
      userId: currentUserID,
      people: this.numberOfPeople,
    };
    console.log("User ID is:", currentUserID);
    this.BookingService.addBooking(newBooking).subscribe({
      next: (res) => {
        alert('נרשמת בהצלחה!');
        this.tripBookings = [...this.tripBookings, res];
        this.tripBookings.push(res);
        this.numberOfPeople = 1; 
      },
      error: (err) => alert('חלה שגיאה בהרשמה')
    });

  } else {
    alert('עליך להתחבר כדי להירשם לטיול');
    console.log("No user found");
  }
}
onCancelRegistration() {
  const currentUser = this.authService.getCurrentUser();
  
  if (confirm('האם ברצונך לבטל את ההרשמה?')) {
    const bookingToDelete = this.tripBookings.find(b => String(b.userId) === String(currentUser.id));

    if (bookingToDelete && bookingToDelete.id) {
      this.BookingService.deleteBooking(bookingToDelete.id).subscribe({
        next: () => {
          alert('ההרשמה בוטלה בהצלחה');
          
          this.tripBookings = this.tripBookings.filter(b => b.id !== bookingToDelete.id);
          this.isUserRegistered = false;
          
          this.cdr.detectChanges();
        },
        error: (err) => {
          console.error('שגיאה בביטול ההרשמה', err);
          alert('לא ניתן היה לבטל את ההרשמה כרגע');
        }
      });
    }
  }
}

}
