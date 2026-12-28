import { Component, Input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { PersonCardComponent } from 'src/app/layout/manager/vacancy-dashboard/shared/components/person-card/person-card.component';
import { TeamEditor } from 'src/app/shared/utils/team-editor';
import { EmployeeDashboardService } from '../../../services/employee-dashboard.service';

@Component({
  selector: 'app-managers-team',
  templateUrl: './managers-team.component.html',
  imports: [MatIconModule, PersonCardComponent],
})
export class ManagersTeamComponent extends TeamEditor {
  @Input() manager_team: Array<any> = [];
  @Input() emploee_details;
  @Input() managers: Array<any> = [];
  /** Only the employee's HR may change the team. */
  @Input() isAvailableUpdate: boolean = false;

  constructor(private employeeDashboardService: EmployeeDashboardService) {
    super();
  }

  protected get team() {
    return this.manager_team ?? [];
  }

  protected saveTeam(team: any[]) {
    this.employeeDashboardService
      .updateEmployee(this.emploee_details.id, {
        managers_team: team.map(({ id }) => id),
      })
      .subscribe(() => {
        this.manager_team = team;
        this.emploee_details.managers_team = team;
      });
  }
}
