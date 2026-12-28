import { TranslatePipe } from '@ngx-translate/core';
import { Component } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { AuthService } from '../service/auth.service';
import { PasswordFieldComponent } from '../shared/components/password-field/password-field.component';
import { passwordPattern, passwordsMatch } from '../shared/utils/password';

/** Opened from the invite link: lets a manager choose a password. */
@Component({
  selector: 'app-manager-registration',
  templateUrl: './manager-registration.component.html',
  imports: [
    TranslatePipe,
    ReactiveFormsModule,
    RouterModule,
    PasswordFieldComponent,
  ],
})
export class ManagerRegistrationComponent {
  form = this.fb.group(
    {
      password: ['', [Validators.required, passwordPattern]],
      confirmPassword: ['', [Validators.required]],
    },
    { validators: passwordsMatch },
  );
  private invite = {
    id: this.route.snapshot.queryParamMap.get('id'),
    token: this.route.snapshot.queryParamMap.get('token'),
  };

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private route: ActivatedRoute,
  ) {}

  get hasInvite(): boolean {
    return !!this.invite.id && !!this.invite.token;
  }

  getControl(name: string) {
    return this.form.get(name) as FormControl;
  }

  onSubmit() {
    if (this.form.invalid) return;
    this.authService
      .updateManagerPass({ ...this.form.getRawValue(), ...this.invite })
      .subscribe();
  }
}
