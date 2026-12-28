import { Component } from '@angular/core';
import { AuthService } from '../service/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  standalone: false,
})
export class LoginComponent {
  constructor(private authService: AuthService) {}

  loginByCompany(credentials) {
    this.authService.loginByCompany(credentials).subscribe();
  }

  loginUser(credentials) {
    this.authService.loginUser(credentials).subscribe();
  }
}
