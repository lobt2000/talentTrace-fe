import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SidebarMenuModule } from 'src/app/shared/components/sidebar-menu/sidebar-menu.module';
import { CompanyComponent } from './company.component';
import { CompanyRoutingModule } from './company-routing.module';

@NgModule({
  declarations: [CompanyComponent],
  imports: [RouterModule, SidebarMenuModule, CompanyRoutingModule],
})
export class CompanyModule {}
