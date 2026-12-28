import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
import { DatePipe } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { TranslatePipe } from '@ngx-translate/core';
import {
  countriesType,
  departmentTypes,
  employmentTypes,
  positionTypes,
  qualificationLevel,
  statusTypes,
  subDepartmentTypes,
  unitTypes,
} from '../../constansts/personal-info-constants/personal-info.model';
import { ICommon } from '../../interfaces/common/common.interface';

interface IField {
  name: string;
  label: string;
  kind: 'text' | 'email' | 'tel' | 'date' | 'select';
}

const DELIVERY = 6;
/** The name the API gives managers who sign up on their own. */
const PLACEHOLDER_NAME = 'Please change me';

const text = (name: string, label: string): IField => ({
  name,
  label,
  kind: 'text',
});
const select = (name: string, label: string): IField => ({
  name,
  label,
  kind: 'select',
});

/** The details of a manager or an employee, to read or to edit. */
@Component({
  selector: 'app-general-info-profile',
  templateUrl: './general-info-profile.component.html',
  styleUrls: ['./general-info-profile.component.scss'],
  imports: [
    DatePipe,
    ReactiveFormsModule,
    TranslatePipe,
    MatInputModule,
    MatSelectModule,
    MatFormFieldModule,
    MatDatepickerModule,
  ],
})
export class GeneralInfoProfileComponent implements OnInit, OnChanges {
  @Input() editMode: boolean = false;
  @Input() person;
  /** Emits the form once; its owner reads the value when saving. */
  @Output() updateFormValue: EventEmitter<FormGroup> = new EventEmitter();

  readonly sections: { title: string; fields: IField[] }[] = [
    {
      title: 'Personal',
      fields: [
        text('firstName', 'Name'),
        text('surName', 'Surname'),
        select('country', 'Country'),
        text('city', 'City'),
        { name: 'phoneNumber', label: 'Phone number', kind: 'tel' },
        { name: 'workEmail', label: 'Work email', kind: 'email' },
      ],
    },
    {
      title: 'Work',
      fields: [
        select('status', 'Status'),
        select('employmentType', 'Type'),
        { name: 'startDate', label: 'Start date', kind: 'date' },
        select('department', 'Department'),
        select('subDepartment', 'Sub department'),
        select('position', 'Position'),
        select('level', 'Level'),
        select('unit', 'Unit'),
        text('projectName', 'Project name'),
        text('hr', 'HR'),
      ],
    },
  ];

  employeeFrom: FormGroup = this.fb.group({
    firstName: ['', Validators.required],
    surName: ['', Validators.required],
    country: [null, Validators.required],
    city: ['', Validators.required],
    phoneNumber: ['', Validators.required],
    workEmail: ['', [Validators.required, Validators.email]],
    status: [null, Validators.required],
    employmentType: [null, Validators.required],
    startDate: [null, Validators.required],
    department: [null, Validators.required],
    subDepartment: [null],
    position: [null, Validators.required],
    level: [null, Validators.required],
    unit: [null, Validators.required],
    projectName: ['', Validators.required],
    hr: ['', Validators.required],
  });

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.updateFormValue.emit(this.employeeFrom);
  }

  ngOnChanges({ person, editMode }: SimpleChanges): void {
    // Also runs when editing starts, which drops earlier unsaved changes
    if (this.person && (person || editMode)) {
      this.employeeFrom.reset(
        Object.fromEntries(
          Object.keys(this.employeeFrom.controls).map((name) => [
            name,
            this.getSavedValue(name),
          ]),
        ),
      );
    }
    this.updateSubDepartment();
  }

  getOptions(name: string): ICommon[] {
    switch (name) {
      case 'country':
        return countriesType;
      case 'status':
        // Only new sign-ups are pending; the API refuses to set it
        return statusTypes.filter((el) => el.name !== 'Pending');
      case 'employmentType':
        return employmentTypes;
      case 'department':
        return departmentTypes;
      case 'subDepartment':
        return subDepartmentTypes;
      case 'position':
        return this.positions;
      case 'level':
        return qualificationLevel;
      case 'unit':
        return unitTypes;
      default:
        return [];
    }
  }

  isShown(name: string): boolean {
    return name !== 'subDepartment' || this.isDelivery;
  }

  /** The choices below a changed one depend on it, so they start over. */
  onSelect(name: string) {
    const dependents = {
      department: ['subDepartment', 'position', 'level'],
      subDepartment: ['position', 'level'],
      position: ['level'],
    }[name];
    dependents?.forEach((el) => this.employeeFrom.get(el).reset());
    this.updateSubDepartment();
  }

  sameOption(a: ICommon | null, b: ICommon | null): boolean {
    return a?.id === b?.id;
  }

  getValue(name: string) {
    const value = this.person?.[name];
    return value?.name ?? (typeof value === 'object' ? null : value);
  }

  private get isDelivery(): boolean {
    const department = this.editMode
      ? this.employeeFrom.value.department
      : this.person?.department;
    return department?.id === DELIVERY;
  }

  private get positions(): ICommon[] {
    const { department, subDepartment } = this.employeeFrom.value;
    const id = (subDepartment ?? department)?.id;
    return positionTypes.filter((el) => el.department.id === id);
  }

  private updateSubDepartment() {
    const control = this.employeeFrom.get('subDepartment');
    control.setValidators(this.isDelivery ? Validators.required : null);
    control.updateValueAndValidity();
  }

  /** Unset choices are saved as empty objects. */
  private getSavedValue(name: string) {
    const value = this.person[name];
    if (value && typeof value === 'object')
      return value.id === undefined || value.name === 'Pending' ? null : value;
    return value === PLACEHOLDER_NAME ? null : (value ?? null);
  }
}
