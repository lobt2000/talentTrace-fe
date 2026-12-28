import { TranslatePipe } from '@ngx-translate/core';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { RouterModule } from '@angular/router';
import { UserType } from '../../constansts/user-type.model';
import { passwordPattern, passwordsMatch } from '../../utils/password';
import { PasswordFieldComponent } from '../password-field/password-field.component';

@Component({
  selector: 'app-signUp',
  templateUrl: './signUp.component.html',
  imports: [
    TranslatePipe,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    RouterModule,
    PasswordFieldComponent,
  ],
})
export class SignUpComponent implements OnInit {
  form: FormGroup;
  @Input() typeOfUser: string = UserType.User;
  @Output() formValue: EventEmitter<any> = new EventEmitter();

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.form = this.fb.group(
      {
        email: ['', [Validators.required, Validators.email]],
        ...(this.typeOfUser === UserType.User && {
          companyEmail: ['', [Validators.required, Validators.email]],
        }),
        password: ['', [Validators.required, passwordPattern]],
        confirmPassword: ['', [Validators.required]],
      },
      { validators: passwordsMatch },
    );
  }

  getControl(name: string) {
    return this.form.get(name) as FormControl;
  }

  submitForm() {
    if (this.form.valid) this.formValue.emit(this.form.getRawValue());
  }
}
