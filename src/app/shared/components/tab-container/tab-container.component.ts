import { TranslatePipe } from '@ngx-translate/core';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';
import { SignUpComponent } from '../signUp/signUp.component';
import { SignInComponent } from '../signIn/signIn.component';

@Component({
  selector: 'app-tab-container',
  templateUrl: './tab-container.component.html',
  imports: [TranslatePipe, MatTabsModule, SignUpComponent, SignInComponent],
})
export class TabContainerComponent {
  readonly tabs = [
    { type: 'user', label: 'Manager' },
    { type: 'company', label: 'Company' },
  ];
  @Input() typeOfAction: string = 'login';
  @Output() formUserValue: EventEmitter<any> = new EventEmitter();
  @Output() formCompanyValue: EventEmitter<any> = new EventEmitter();

  onGetFormValue(event) {
    if ('companyEmail' in event) this.formUserValue.emit(event);
    else this.formCompanyValue.emit(event);
  }
}
