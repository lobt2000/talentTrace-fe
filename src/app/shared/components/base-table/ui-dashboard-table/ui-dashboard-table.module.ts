import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { TranslatePipe } from '@ngx-translate/core';
import { UiDashboardTableComponent } from './ui-dashboard-table.component';

@NgModule({
  declarations: [UiDashboardTableComponent],
  imports: [CommonModule, MatIconModule, TranslatePipe],
  exports: [UiDashboardTableComponent],
})
export class UiDashboardTableModule {}
