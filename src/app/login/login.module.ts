import { TranslatePipe } from '@ngx-translate/core';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TabContainerComponent } from '../shared/components/tab-container/tab-container.component';
import { LoginComponent } from './login.component';
import { LoginRoutingModule } from './login-routing.module';

@NgModule({
  declarations: [LoginComponent],
  imports: [
    TranslatePipe,
    RouterModule,
    TabContainerComponent,
    LoginRoutingModule,
  ],
})
export class LoginModule {}
