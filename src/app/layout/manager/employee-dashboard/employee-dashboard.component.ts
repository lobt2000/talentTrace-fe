import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BreadcrumbsService } from 'src/app/service/breadcrumbs.service';
import { ColumnModel } from 'src/app/shared/models/column.model';
import { EmployeeDashboardService } from './services/employee-dashboard.service';

@Component({
  selector: 'app-employee-dashboard',
  templateUrl: './employee-dashboard.component.html',
  standalone: false,
})
export class EmployeeDashboardComponent implements OnInit {
  employee_list: any[] = [];
  readonly defaultBreadcrumb = {
    label: 'Dashboard',
    value: 'dashboard',
    link: '/manager/employee-dashboard',
  };
  readonly columns: ColumnModel[] = [
    { value: 1, label: 'Employee name', field: 'name' },
    { value: 2, label: 'Email', field: 'workEmail' },
    { value: 3, label: 'Position', field: 'fullPosition' },
    { value: 4, label: 'Start date', field: 'startDate' },
  ];

  constructor(
    private breadcrumbsService: BreadcrumbsService,
    private router: Router,
    private route: ActivatedRoute,
    private employeeService: EmployeeDashboardService,
  ) {}

  ngOnInit(): void {
    this.breadcrumbsService.setTrail();
    this.employeeService
      .getAllEmployees()
      .subscribe((res) => (this.employee_list = res.data));
  }

  onGoToItem({ id }) {
    this.router.navigate([id], { relativeTo: this.route });
  }
}
