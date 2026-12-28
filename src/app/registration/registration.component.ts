import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { switchMap } from 'rxjs';
import { AuthService } from '../service/auth.service';
import { DialogService } from '../service/dialog.service';

@Component({
  selector: 'app-registration',
  templateUrl: './registration.component.html',
  standalone: false,
})
export class RegistrationComponent {
  constructor(
    private router: Router,
    private authService: AuthService,
    private dialogs: DialogService,
  ) {}

  registrationCompany(event) {
    this.authService.signUpCompany(event).subscribe();
  }

  registrationManager(event) {
    this.authService
      .signUpManager(event)
      .pipe(
        switchMap(() =>
          this.dialogs.message(
            'You can sign in as soon as your company accepts the request.',
            'Request sent',
          ),
        ),
      )
      .subscribe(() => this.router.navigate(['home']));
  }
}
