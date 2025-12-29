import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  // private apiUrl = 'http://192.168.0.236:5000/api'; 
  // private apiUrl = 'https://a6791c600e75.ngrok-free.app/api'; 

  private apiUrl = 'https://ascomp.salesxceed.com:5000/api';

  constructor(private http: HttpClient) {}

  login(data: { identifier: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth/login`, data);
  }


  sendOtp(identifier: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth/sendOtp`, { identifier });
  }

  verifyOtp(identifier: string, otp: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth/verifyOtp`, { identifier, otp });
  }


  getDashboardData(): Observable<any> {
    return this.http.get(`${this.apiUrl}/dashboard`);
  }

}
