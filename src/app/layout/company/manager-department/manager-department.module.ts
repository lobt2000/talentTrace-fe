import { NgModule } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { MatIconModule } from '@angular/material/icon';
import { MatStepperModule } from '@angular/material/stepper';
import { SharedModule } from 'src/app/shared/shared.module';
import { CollapseItemListModule } from 'src/app/shared/components/collapse-item-list/collapse-item-list.module';
import { UiDashboardTableModule } from 'src/app/shared/components/base-table/ui-dashboard-table/ui-dashboard-table.module';
import { GeneralInfoProfileComponent } from 'src/app/shared/components/general-info-profile/general-info-profile.component';
import { ManagerDepartmentRoutingModule } from './manager-department.routing';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ManagerDepartmentComponent } from './manager-department.component';
import { ManuallAdditionComponent } from './manuall-addition/manuall-addition.component';
import { AdditionByUploadingComponent } from './addition-by-uploading/addition-by-uploading.component';

@NgModule({
  declarations: [
    DashboardComponent,
    ManagerDepartmentComponent,
    ManuallAdditionComponent,
    AdditionByUploadingComponent,
  ],
  imports: [
    TranslatePipe,
    MatIconModule,
    MatStepperModule,
    SharedModule,
    CollapseItemListModule,
    UiDashboardTableModule,
    GeneralInfoProfileComponent,
    ManagerDepartmentRoutingModule,
  ],
})
export class ManagerDepartmentModule {}
