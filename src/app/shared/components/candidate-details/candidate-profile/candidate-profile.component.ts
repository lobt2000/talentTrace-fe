import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  Output,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { TranslatePipe } from '@ngx-translate/core';
import { DialogService } from 'src/app/service/dialog.service';
import { ImageSrcPipe } from 'src/app/shared/pipes/image-src.pipe';
import { readPickedFile } from 'src/app/shared/utils/file';
import { FileFieldComponent } from '../../file-field/file-field.component';

@Component({
  selector: 'app-candidate-profile',
  templateUrl: './candidate-profile.component.html',
  styleUrls: ['./candidate-profile.component.scss'],
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    TranslatePipe,
    FileFieldComponent,
    ImageSrcPipe,
  ],
})
export class CandidateProfileComponent implements OnChanges {
  @Input() isCreation = false;
  @Input({ required: true }) candidate_details;
  /** The request body for the API. */
  @Output() saved = new EventEmitter<FormData>();

  readonly fields = [
    { name: 'firstName', label: 'First name', type: 'text' },
    { name: 'surName', label: 'Surname', type: 'text' },
    { name: 'email', label: 'Email', type: 'email' },
    { name: 'position', label: 'Position', type: 'text' },
  ];
  isEditing = false;

  form = this.fb.group({
    firstName: ['', Validators.required],
    surName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    position: ['', Validators.required],
    cv: [null as string | null, Validators.required],
    icon: [null as string | null],
  });

  constructor(
    private fb: FormBuilder,
    private dialogs: DialogService,
  ) {}

  ngOnChanges(): void {
    this.reset();
  }

  reset() {
    const { firstName, surName, email, position, cv, icon } =
      this.candidate_details;
    this.isEditing = this.isCreation;
    this.form.reset({
      firstName,
      surName,
      email,
      position,
      cv: cv?.data ?? null,
      icon: icon?.data ?? icon ?? null,
    });
  }

  async onPickPhoto(event: Event) {
    try {
      const icon = await readPickedFile(event, 'image');
      if (icon) this.form.patchValue({ icon });
    } catch (error) {
      this.dialogs.message(error.message, "Can't use this file");
    }
  }

  onSubmit() {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;

    const { cv, icon, ...candidate } = this.form.getRawValue();
    const body = new FormData();
    body.append('candidate', JSON.stringify({ ...candidate, icon }));
    // The CV is large, so it's only sent when it changed
    if (cv !== this.candidate_details.cv?.data) body.append('data', cv);
    this.saved.emit(body);
  }
}
