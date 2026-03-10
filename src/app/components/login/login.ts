import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ServiceAuth } from '../../services/Auth/auth'; 

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
  styleUrl: './login.css',
  standalone: true,
  imports: [FormsModule, CommonModule]
})
export class LoginComponent {
  username = '';
  password = '';
  errorMessage = '';

  constructor(private userService: ServiceAuth, private router: Router) {}

  onLogin() {
    this.userService.getUsers().subscribe({
      next: (users: any[]) => {
        const user = users.find(u => u.name === this.username && u.password === this.password);
        
        if (user) {
          this.userService.setCurrentUser(user);      
          this.router.navigate(['/home']);
        } else {
          this.errorMessage = 'שם משתמש או סיסמה שגויים';
        }
      },
      error: () => {
        this.errorMessage = 'אירעה שגיאה בחיבור לשרת';
      }
    });
  }
}