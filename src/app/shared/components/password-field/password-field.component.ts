import { TranslatePipe } from '@ngx-translate/core';
import { Component, Input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-password-field',
  imports: [
    TranslatePipe,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
  ],
  template: `
    <mat-form-field
      appearance="outline"
      class="w-100"
      subscriptSizing="dynamic"
    >
      <mat-label>{{ label | translate }}</mat-label>
      <input
        matInput
        [type]="hidden ? 'password' : 'text'"
        [formControl]="control"
        [autocomplete]="autocomplete"
      />
      <button
        mat-icon-button
        matSuffix
        type="button"
        [attr.aria-label]="'Show password' | translate"
        [attr.aria-pressed]="!hidden"
        (click)="hidden = !hidden"
      >
        <mat-icon>{{ hidden ? 'visibility_off' : 'visibility' }}</mat-icon>
      </button>
      @if (hint) {
        <mat-hint>{{ hint | translate }}</mat-hint>
      }
      @if (control.hasError('required')) {
        <mat-error>{{ 'Enter a password' | translate }}</mat-error>
      } @else if (control.invalid) {
        <mat-error>
          {{
            '8–30 characters: upper and lower case, a number and a symbol'
              | translate
          }}
        </mat-error>
      }
    </mat-form-field>
  `,
})
export class PasswordFieldComponent {
  @Input({ required: true }) control: FormControl;
  @Input() label = 'Password';
  @Input() hint = '';
  @Input() autocomplete: AutoFill = 'current-password';
  hidden = true;
}
