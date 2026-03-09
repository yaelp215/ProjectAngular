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
    // שליפת משתמשים מהשרת באמצעות השירות [cite: 29]
    this.userService.getUsers().subscribe({
      next: (users: any[]) => {
        // אימות המשתמש לפי שם (name) וסיסמה (password) 
        const user = users.find(u => u.name === this.username && u.password === this.password);
        
        if (user) {
          // משתמש מורשה נשמר במערכת ומועבר לעמוד ה-home [cite: 42]
          // טיפ: מומלץ לשמור את אובייקט ה-user בתוך משתנה ב-UserService לשימוש בשאר העמודים
          this.router.navigate(['/home']);
        } else {
          // ניסיונות כניסה עם משתמש לא מורשה יידחו עם הודעה מתאימה 
          this.errorMessage = 'שם משתמש או סיסמה שגויים';
        }
      },
      error: () => {
        this.errorMessage = 'אירעה שגיאה בחיבור לשרת';
      }
    });
  }
}
