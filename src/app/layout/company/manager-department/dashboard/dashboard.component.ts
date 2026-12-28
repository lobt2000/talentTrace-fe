import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { BreadcrumbsService } from 'src/app/service/breadcrumbs.service';
import { CommonUrls } from 'src/app/shared/constansts/common/common.constants';
import { ManagerDepartmentService } from '../services/manager-department.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  standalone: false,
})
export class DashboardComponent implements OnInit {
  managers_list: any[] = [];

  constructor(
    private breadcrumbsService: BreadcrumbsService,
    private router: Router,
    private service: ManagerDepartmentService,
  ) {}

  ngOnInit(): void {
    this.breadcrumbsService.setTrail();
    this.service
      .getAllManagers()
      .subscribe((res) => (this.managers_list = res.data));
  }

  onGoToItem({ id }) {
    this.openForm({ actionType: 'editing', id });
  }

  onAdd() {
    this.openForm({ actionType: 'creation' });
  }

  private openForm(queryParams: { actionType: string; id?: string }) {
    this.router.navigate(
      [CommonUrls.Company, 'manager-department', 'add-manually'],
      {
        queryParams,
      },
    );
  }
}
