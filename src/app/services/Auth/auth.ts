import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ServiceAuth {
  private currentUser :any = null;
  constructor(private http: HttpClient) {}
  private apiUrl = 'http://localhost:3000/users';
  setCurrentUser(user: any) {
    this.currentUser = user;
  }
  getCurrentUser() {
    console.log("Service: currentUser is:", this.currentUser);
    return this.currentUser;
  }

  isUserAdmin(): boolean {
    return this.currentUser?.isAdmin || false;
  }
  getUserByName(username: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}?name=${username}`);
  }

  registerUser(user: any): Observable<any> {
    return this.http.post(this.apiUrl, user);
  }
  getUsers(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
}
