import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DialogService } from 'src/app/service/dialog.service';
import { getSkillsArray } from 'src/app/shared/constansts/vacation.constants';
import { readPickedFile } from 'src/app/shared/utils/file';
import { decodeLegacyHtml } from 'src/app/shared/utils/html';

const DEFAULT_COVER = { data: 'assets/img/default-cover.svg' };

@Component({
  selector: 'app-vacancy-form',
  templateUrl: './vacancy-form.component.html',
  styleUrls: ['./vacancy-form.component.scss'],
  standalone: false,
})
export class VacancyFormComponent implements OnInit, OnChanges {
  @Input() isCreation: boolean;
  @Input() canEdit: boolean = false;
  @Input() vacancy_details;
  /** Emits the form once; the page reads it when creating the vacancy. */
  @Output() formReady: EventEmitter<FormGroup> = new EventEmitter();
  @Output() editFormValue: EventEmitter<any> = new EventEmitter();

  isEditing: boolean = false;
  readonly skills = getSkillsArray();
  readonly jobTypes = [
    { name: 'Full-Time', id: 0 },
    { name: 'Part-Time', id: 1 },
    { name: 'Seasonal', id: 2 },
    { name: 'Contract', id: 3 },
    { name: 'Temporary', id: 4 },
  ];
  readonly currencies = [
    { name: 'usd', icon: 'attach_money', id: 0 },
    { name: 'eur', icon: 'euro_symbol', id: 1 },
    { name: 'gbp', icon: 'currency_pound', id: 2 },
    { name: 'uah', icon: 'currency_exchange', id: 3 },
  ];

  form = this.fb.group({
    name: ['', Validators.required],
    description: ['', Validators.required],
    range: this.fb.group({
      start: [null as Date | null, Validators.required],
      end: [null as Date | null, Validators.required],
    }),
    quota: [null as number | null, [Validators.required, Validators.min(1)]],
    expirience: ['', Validators.required],
    jobType: [null as any, Validators.required],
    salary: this.fb.group({
      currency: [null as any, Validators.required],
      value: [null as number | null, [Validators.required, Validators.min(0)]],
    }),
    location: [''],
    skill: [[] as any[], Validators.required],
    bgIcon: [DEFAULT_COVER],
    hiring_manger: [''],
  });

  constructor(
    private fb: FormBuilder,
    private dialogs: DialogService,
  ) {}

  ngOnInit(): void {
    this.formReady.emit(this.form);
  }

  ngOnChanges({ vacancy_details }: SimpleChanges): void {
    if (vacancy_details) this.resetForm();
  }

  resetForm() {
    this.isEditing = this.isCreation;
    if (this.isCreation) {
      this.form.controls.hiring_manger.setValue(
        this.vacancy_details.managers[0]?.name ?? '',
      );
      return;
    }
    this.form.reset({ bgIcon: DEFAULT_COVER });
    this.form.patchValue({
      ...this.vacancy_details,
      description: this.description,
    });
  }

  onEdit() {
    this.form.markAllAsTouched();
    if (this.form.valid) this.editFormValue.emit(this.form.getRawValue());
  }

  async onUploadBgImg(event: Event) {
    try {
      const data = await readPickedFile(event, 'image');
      if (data) this.form.controls.bgIcon.setValue({ data });
    } catch (error) {
      this.dialogs.message(error.message, "Can't use this file");
    }
  }

  sameOption(a, b): boolean {
    return a?.id === b?.id;
  }

  get description(): string {
    return decodeLegacyHtml(this.vacancy_details?.description);
  }

  get cover(): string {
    const { data } = this.form.value.bgIcon ?? DEFAULT_COVER;
    return `url("${data}")`;
  }
}
