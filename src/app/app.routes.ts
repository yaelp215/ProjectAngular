// import { Routes } from '@angular/router';
// import { AllTrips } from '../app/components/all-trips/all-trips';
// import { TripForm} from '../app/components/trip-form/trip-form';
// import {TripDetails} from '../app/components/trip-details/trip-details'
// import {MyTrips} from '../app/components/my-trips/my-trips'
// import {RegisterComponent} from '../app/components/register/register'
// import {LoginComponent} from '../app/components/login/login'
// import {HomeComponent} from '../app/components/home/home'

// export const routes: Routes = [
//   { path: 'login', component: LoginComponent },
//   { path: 'register', component: RegisterComponent },
//   { path: 'all-trips', component: AllTrips },
//   { path: 'add-trip', component: TripForm },       
//   { path: 'edit-trip/:id', component: TripForm },  
//   { path: 'trip-details/:id', component: TripDetails }, 
//   { path: 'my-trips', component: MyTrips },
//   { path: 'home', component: HomeComponent },
// { path: '', redirectTo: '/login', pathMatch: 'full' }
// ];


import { Routes } from '@angular/router';
import { AllTrips } from '../app/components/all-trips/all-trips';
import { TripForm} from '../app/components/trip-form/trip-form';
import {TripDetails} from '../app/components/trip-details/trip-details'
import {MyTrips} from '../app/components/my-trips/my-trips'
import {RegisterComponent} from '../app/components/register/register'
import {LoginComponent} from '../app/components/login/login'
import {HomeComponent} from '../app/components/home/home'

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { 
    path: 'home', 
    component: HomeComponent,
    children: [
      { path: 'all-trips', component: AllTrips }, // יוצג בתוך ה-outlet של Home
      { path: 'my-trips', component: MyTrips },   // יוצג בתוך ה-outlet של Home
      { path: '', redirectTo: 'all-trips', pathMatch: 'full' } // ברירת מחדל לפי דרישה 
    ]
  },
  { path: 'add-trip', component: TripForm },       
  { path: 'edit-trip/:id', component: TripForm },  
  { path: 'trip-details/:id', component: TripDetails }, 
  { path: '', redirectTo: '/login', pathMatch: 'full' }

];