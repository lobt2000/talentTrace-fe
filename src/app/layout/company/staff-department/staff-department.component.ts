import { Component } from '@angular/core';

@Component({
  selector: 'app-staff-department',
  templateUrl: './staff-department.component.html',
  standalone: false,
})
export class StaffDepartmentComponent {
  defaultBreadcrumb = {
    label: 'Dashboard',
    value: 'dashboard',
    link: '/company/company-members',
  };
}
