import { TranslatePipe } from '@ngx-translate/core';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TabContainerComponent } from '../shared/components/tab-container/tab-container.component';
import { RegistrationComponent } from './registration.component';
import { RegistrationRoutingModule } from './registration-routing.module';

@NgModule({
  declarations: [RegistrationComponent],
  imports: [
    TranslatePipe,
    RouterModule,
    TabContainerComponent,
    RegistrationRoutingModule,
  ],
})
export class RegistrationModule {}
