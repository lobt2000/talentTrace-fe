import { Component, Input, OnInit } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { ActivatedRoute, Router } from '@angular/router';
import { switchMap } from 'rxjs';
import { DialogService } from 'src/app/service/dialog.service';
import { PerfomanceCardComponent } from 'src/app/shared/components/perfomance-card/perfomance-card.component';
import { UiSearchComponent } from 'src/app/shared/components/ui/ui-search/ui-search.component';
import { PageActions } from 'src/app/shared/constansts/page-actions.model';
import { IOptions } from 'src/app/shared/interfaces/options.interface';
import { searchPeople } from 'src/app/shared/utils/search';
import { EmployeeDashboardService } from '../../../services/employee-dashboard.service';

/** The list of an employee's performance reviews. */
@Component({
  selector: 'app-perfomance',
  imports: [MatIconModule, PerfomanceCardComponent, UiSearchComponent],
  templateUrl: './perfomance.component.html',
})
export class PerfomanceComponent implements OnInit {
  @Input() id: string;
  perfomances: any[] = [];
  query = '';
  readonly perfomanceOption: Array<IOptions> = [
    { type: 'delete', name: 'Delete', icon: { name: 'delete', color: 'red' } },
  ];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private employeeService: EmployeeDashboardService,
    private dialogs: DialogService,
  ) {}

  ngOnInit(): void {
    this.employeeService
      .getAllPerfomance(this.id)
      .subscribe((res) => (this.perfomances = res.data));
  }

  get visiblePerfomances() {
    return searchPeople(this.perfomances, this.query);
  }

  onOpen(id: string = PageActions.CREATION) {
    this.router.navigate(['perfomance', id], { relativeTo: this.route });
  }

  onDelete({ id, name }) {
    this.dialogs
      .confirm(`Delete the review "${name}"?`)
      .pipe(
        switchMap(() =>
          this.employeeService.deleteEmployeePerfomance(this.id, id),
        ),
      )
      .subscribe(
        () =>
          (this.perfomances = this.perfomances.filter((el) => el.id !== id)),
      );
  }
}
