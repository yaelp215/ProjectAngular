import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ServiceTrips } from '../../services/Trips/service-trips';

@Component({
  selector: 'app-trip-form',
  imports: [ReactiveFormsModule],
  templateUrl: './trip-form.html',
  styleUrl: './trip-form.css',
})
export class TripForm implements OnInit{
  tripForm!: FormGroup;
  isEditMode =false;
  id: string | null = null;
  constructor(
    private fb: FormBuilder,
    private tripService: ServiceTrips,
    private route: ActivatedRoute,
    public router: Router
  ) {
    this.tripForm = this.fb.group({
      id: [null],
      name: ['', [Validators.required, Validators.minLength(3)]],
      destination: ['', Validators.required],
      price: [0, [Validators.required, Validators.min(1)]],
      image: ['']
    });
  }

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id');
    if (this.id) {
      this.isEditMode = true;
      this.tripService.getTripById(this.id).subscribe(trip => {
        this.tripForm.patchValue(trip); 
      });
    }
  }
  onSubmit() {
    if (this.tripForm.invalid) return;
    const tripData = this.tripForm.value;
    if (this.isEditMode) {
      this.tripService.updateTrip(tripData).subscribe(() => {
        alert('עודכן בהצלחה!');
        this.router.navigate(['/all-trips']);
      });
    } else {
      delete tripData.id;
      this.tripService.addTrip(tripData).subscribe(() => {
        alert('נוסף בהצלחה!');
        this.router.navigate(['/all-trips']);
      });
    }
  }
  onCancel() {
  this.router.navigate(['/all-trips']);
}

}
