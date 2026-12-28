import { NgModule } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { SharedModule } from 'src/app/shared/shared.module';
import { UiDashboardTableModule } from 'src/app/shared/components/base-table/ui-dashboard-table/ui-dashboard-table.module';
import { EmployeeDashboardRoutingModule } from './employee-dashboard.routing';
import { EmployeeDashboardComponent } from './employee-dashboard.component';

@NgModule({
  declarations: [EmployeeDashboardComponent],
  imports: [
    TranslatePipe,
    SharedModule,
    UiDashboardTableModule,
    EmployeeDashboardRoutingModule,
  ],
})
export class EmployeeDashboardModule {}
