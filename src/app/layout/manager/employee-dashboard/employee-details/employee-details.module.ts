import { NgModule } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';
import { SharedModule } from 'src/app/shared/shared.module';
import { GeneralInfoProfileComponent } from 'src/app/shared/components/general-info-profile/general-info-profile.component';
import { ManagersTeamComponent } from '../shared/components/managers-team/managers-team.component';
import { PerfomanceComponent } from '../shared/components/perfomance/perfomance.component';
import { EmployeeDetailsRoutingModule } from './employee-details.routing';
import { EmployeeDetailsComponent } from './employee-details.component';

@NgModule({
  declarations: [EmployeeDetailsComponent],
  imports: [
    MatTabsModule,
    SharedModule,
    GeneralInfoProfileComponent,
    ManagersTeamComponent,
    PerfomanceComponent,
    EmployeeDetailsRoutingModule,
  ],
})
export class EmployeeDetailsModule {}
