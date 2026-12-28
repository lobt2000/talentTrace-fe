import { NgModule } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { SharedModule } from '../shared/shared.module';
import { InitialPageComponent } from './initial-page.component';
import { InitialPageRoutingModule } from './initial-page-routing.module';

@NgModule({
  declarations: [InitialPageComponent],
  imports: [
    MatIconModule,
    RouterModule,
    TranslatePipe,
    SharedModule,
    InitialPageRoutingModule,
  ],
})
export class InitialPageModule {}
