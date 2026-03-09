import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent implements OnInit {
fullName: string = 'אורח';
  constructor(private router: Router) {}

  ngOnInit(): void {
    this.fullName = 'משתמש מחובר'; 
  }

  onLogout(): void {
    this.router.navigate(['/login']);
  }
}