import { Component } from '@angular/core';
import { Router } from '@angular/router'; 
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'] // optional, if you want extra styling
})
export class LoginComponent {
  // 🔹 Properties for ngModel binding
  showForm = false;
  mobile: string = '';
  otp: string = '';

  constructor(private authService: ApiService,private router: Router) {} 

  // 🔹 Methods for button clicks
  getOtp() {
    debugger;
    console.log('OTP requested for:', this.mobile);
    this.authService.sendOtp(this.mobile).subscribe({
      next: (res) => {
        console.log('OTP sent successfully:', res);
        alert('OTP sent successfully');
      },
      error: (err) => {
        console.error('Error sending OTP:', err);
        alert('Failed to send OTP'+err.message);
      }
    });
  }

  submitOtp() {
    console.log('OTP submitted:', this.otp);
    this.authService.verifyOtp(this.mobile, this.otp).subscribe({
      next: (res) => {
        console.log('OTP verified successfully:', res);
        alert('Login successful!');
        sessionStorage.setItem("userData", JSON.stringify(res.data))
        this.router.navigate(['/superchamp']);
      },
      error: (err) => {
        console.error('Error verifying OTP:', err);
        alert('Invalid OTP');
      }
    });



    // this.router.navigate(['/superchamp']);
    // TODO: Call API to verify OTP
  }
}
