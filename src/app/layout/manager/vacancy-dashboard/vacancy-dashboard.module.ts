import { NgModule } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { TranslatePipe } from '@ngx-translate/core';
import { SharedModule } from 'src/app/shared/shared.module';
import { CollapseItemListModule } from 'src/app/shared/components/collapse-item-list/collapse-item-list.module';
import { VacancyDashboardRoutingModule } from './vacancy-dasboard.routing';
import { VacancyDashboardComponent } from './vacancy-dashboard.component';

@NgModule({
  declarations: [VacancyDashboardComponent],
  imports: [
    MatIconModule,
    TranslatePipe,
    SharedModule,
    CollapseItemListModule,
    VacancyDashboardRoutingModule,
  ],
})
export class VacancyDashboardModule {}
