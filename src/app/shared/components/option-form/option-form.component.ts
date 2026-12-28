import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Observable, map, of } from 'rxjs';
import { toOptionType } from '../../utils/scores';

export interface IOption {
  id?: string;
  name: string;
  type: string;
}

/** Picks a saved option or creates the one the user typed. */
@Component({
  selector: 'app-option-form',
  imports: [
    ReactiveFormsModule,
    MatAutocompleteModule,
    MatFormFieldModule,
    MatInputModule,
  ],
  templateUrl: './option-form.component.html',
  styles: `
    form {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-start;
      gap: 10px;
      margin: 12px 0;
    }
    mat-form-field {
      flex: 1 1 200px;
    }
    .btn {
      margin-top: 8px;
    }
  `,
})
export class OptionFormComponent {
  @Input() label = '';
  @Input() options: IOption[] = [];
  /** Names that are already in use and so can't be added again. */
  @Input() taken: string[] = [];
  @Input() withScore = false;
  @Input({ required: true }) create: (
    option: IOption,
  ) => Observable<{ data: Record<string, IOption> }>;
  @Output() added = new EventEmitter<IOption & { value?: number }>();
  @Output() cancelled = new EventEmitter<void>();

  form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.pattern(/\S/)]],
    value: [null as number | null, [Validators.min(0), Validators.max(100)]],
  });

  constructor(private fb: FormBuilder) {}

  get suggestions(): IOption[] {
    const query = this.normalize(this.form.value.name);
    return this.options.filter(
      ({ name }) => this.normalize(name).includes(query) && !this.isTaken(name),
    );
  }

  onSubmit() {
    const { name, value } = this.form.controls;
    if (this.isTaken(name.value)) name.setErrors({ taken: true });
    if (this.withScore && value.value === null)
      value.setErrors({ required: true });
    this.form.markAllAsTouched();
    if (this.form.invalid) return;

    this.getOption(name.value.trim()).subscribe(({ id, name, type }) => {
      this.added.emit({
        id,
        name,
        type,
        ...(this.withScore && { value: Number(value.value) }),
      });
      this.form.reset();
    });
  }

  private getOption(name: string): Observable<IOption> {
    const saved = this.options.find(
      (el) => this.normalize(el.name) === this.normalize(name),
    );
    return saved
      ? of(saved)
      : this.create({ name, type: toOptionType(name) }).pipe(
          map(({ data }) => Object.values(data)[0]),
        );
  }

  private isTaken(name: string): boolean {
    return this.taken.some((el) => this.normalize(el) === this.normalize(name));
  }

  private normalize(name: string): string {
    return name.trim().toLowerCase();
  }
}
