import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ServiceAuth } from '../../services/Auth/auth'; 

@Component({
  selector: 'app-register',
  templateUrl: './register.html',
  styleUrl: './register.css',
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class RegisterComponent {
  username = '';
    email = '';
  password = '';
  passwordVerify = '';
  errorMessage = '';

  constructor(private userService: ServiceAuth, private router: Router) {}

  onRegister() {
    if (this.password !== this.passwordVerify) {
      this.errorMessage = 'הסיסמאות אינן תואמות';
      return;
    }

    this.userService.getUserByName(this.username).subscribe({
      next: (users) => {
        if (users.length > 0) {
          this.errorMessage = 'שם משתמש זה כבר תפוס'; // 
        } else {
          const newUser = { 
            name: this.username, 
            password: this.password, 
            isAdmin: false 
          };

          this.userService.registerUser(newUser).subscribe({
            next: () => {
              this.router.navigate(['/home']); // מעבר לדף הבית ברישום מוצלח 
            },
            error: () => {
              this.errorMessage = 'אירעה שגיאה ברישום, נסה שנית';
            }
          });
        }
      }
    });
  }
}
