import { Component,OnInit,ChangeDetectorRef } from '@angular/core';
import {ServiceBooking} from '../../services/Bookings/booking'
import { ServiceTrips } from '../../services/Trips/service-trips'; 
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule  } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-trip-details',
  imports: [CommonModule,FormsModule],
  templateUrl: './trip-details.html',
  styleUrl: './trip-details.css',
})
export class TripDetails implements OnInit {
  trip: any;
  tripBookings: any[] = [];
  numberOfPeople: number = 1;
  isUserRegistered: boolean = false; // תשתית: כרגע נגדיר ידנית לצורך בדיקה
  constructor(
    private route: ActivatedRoute,
     private Route: Router,
    private tripService: ServiceTrips,
   private BookingService: ServiceBooking,
   private cdr: ChangeDetectorRef,
  ) {
      this.Route.routeReuseStrategy.shouldReuseRoute = () => false;
  }
  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.tripService.getTripById(id).subscribe(data => {
        this.trip = data;
         this.cdr.detectChanges();
      });
      this.BookingService.getAllBookings().subscribe(allBookings => {
        this.tripBookings = allBookings.filter(b => String(b.tripId) === String(id));
         this.cdr.detectChanges();
      });
    }
  }
  onRegister() {
  // const currentUserId = this.authService.getUserId(); // נניח שיש לך פונקציה כזו
  // const currentUserName = this.authService.getUserName(); 

  // const newBooking = {
  //   tripId: this.trip.id,
  //   userId: currentUserId,
  //   customerName: currentUserName,
  //   peopleCount: this.numberOfPeople,
  //   bookingDate: new Date().toISOString()
  // };

  // this.BookingService.addBooking(newBooking).subscribe({
  //   next: (res) => {
  //     alert('נרשמת בהצלחה!');
  //     // עדכון הרשימה בדף באופן מיידי
  //     this.tripBookings.push(res);
  //     this.numberOfPeople = 1; // איפוס השדה
  //   },
  //   error: (err) => alert('חלה שגיאה בהרשמה')
  // });
}
onCancelRegistration() {
  if (confirm('האם את בטוחה שברצונך לבטל את ההרשמה?')) {
    // כאן יבוא ה-Delete מול ה-Server בעתיד
    alert('ההרשמה בוטלה');
    this.isUserRegistered = false;
  }
}
 

}
