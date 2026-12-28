import { NgModule } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { MatIconModule } from '@angular/material/icon';
import { MatStepperModule } from '@angular/material/stepper';
import { SharedModule } from 'src/app/shared/shared.module';
import { CollapseItemListModule } from 'src/app/shared/components/collapse-item-list/collapse-item-list.module';
import { UiDashboardTableModule } from 'src/app/shared/components/base-table/ui-dashboard-table/ui-dashboard-table.module';
import { GeneralInfoProfileComponent } from 'src/app/shared/components/general-info-profile/general-info-profile.component';
import { StaffDepartmentRoutes } from './staff-department.routing';
import { DashboardComponent } from './dashboard/dashboard.component';
import { StaffDepartmentComponent } from './staff-department.component';
import { ManuallAdditionComponent } from './manuall-addition/manuall-addition.component';
import { UploadingAdditionComponent } from './uploading-addition/uploading-addition.component';

@NgModule({
  declarations: [
    DashboardComponent,
    StaffDepartmentComponent,
    ManuallAdditionComponent,
    UploadingAdditionComponent,
  ],
  imports: [
    TranslatePipe,
    MatIconModule,
    MatStepperModule,
    SharedModule,
    CollapseItemListModule,
    UiDashboardTableModule,
    GeneralInfoProfileComponent,
    StaffDepartmentRoutes,
  ],
})
export class StaffDepartmentModule {}
