import { Component } from '@angular/core';

@Component({
  selector: 'app-manager-department',
  templateUrl: './manager-department.component.html',
  standalone: false,
})
export class ManagerDepartmentComponent {
  defaultBreadcrumb = {
    label: 'Dashboard',
    value: 'dashboard',
    link: '/company/manager-department',
  };
}
