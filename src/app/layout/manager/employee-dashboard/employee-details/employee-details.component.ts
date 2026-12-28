import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { forkJoin } from 'rxjs';
import { ManagerDepartmentService } from 'src/app/layout/company/manager-department/services/manager-department.service';
import { BreadcrumbsService } from 'src/app/service/breadcrumbs.service';
import { SessionService } from 'src/app/service/session.service';
import { IBreadcrumb } from 'src/app/shared/interfaces/ui-breadcrumbs.interface';
import { EmployeeDashboardService } from '../services/employee-dashboard.service';

const REVIEWS_TAB = 1;

@Component({
  selector: 'app-employee-details',
  templateUrl: './employee-details.component.html',
  standalone: false,
})
export class EmployeeDetailsComponent implements OnInit {
  @Input() id = '';
  readonly defaultBreadcrumb: IBreadcrumb = {
    label: 'Dashboard',
    value: 'dashboard',
    link: '/manager/employee-dashboard',
  };
  select: number = 0;
  employee;
  managers: any[] = [];

  constructor(
    private breadcrumbsService: BreadcrumbsService,
    private employeeService: EmployeeDashboardService,
    private managersService: ManagerDepartmentService,
    private session: SessionService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    if (this.isPerfomance) this.select = REVIEWS_TAB;
    forkJoin([
      this.employeeService.getEmployee(this.id),
      this.managersService.getAllManagers(),
    ]).subscribe(([employee, managers]) => {
      this.employee = employee.data;
      this.managers = managers.data;
      this.breadcrumbsService.setTrail({
        label: this.employee.name,
        value: this.id,
        link: `/manager/employee-dashboard/${this.id}`,
      });
    });
  }

  /** The API lets only the employee's HR change the managers team. */
  get isAvailableUpdate(): boolean {
    return !!this.employee?.hr && this.employee.hr === this.session.user?.name;
  }

  /** A review is open in the nested outlet. */
  get isPerfomance(): boolean {
    return this.router.url.includes('/perfomance/');
  }
}
