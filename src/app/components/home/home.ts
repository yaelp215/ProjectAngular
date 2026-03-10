import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ServiceAuth } from '../../services/Auth/auth'; 

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent implements OnInit {
  userName: string = '';
  constructor(private ServiceAuth : ServiceAuth , private router: Router) {}

  ngOnInit(): void {
    const user = this.ServiceAuth.getCurrentUser();
    if (user) {
      this.userName = user.name;
    } else {
     this.router.navigate(['/login']);
    }
  }

  onLogout(): void {
   this.ServiceAuth.setCurrentUser(null);
     this.router.navigate(['/login']);
  }
}