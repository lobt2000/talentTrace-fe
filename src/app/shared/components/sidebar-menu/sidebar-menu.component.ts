import { Component } from '@angular/core';
import { AuthService } from 'src/app/service/auth.service';
import { SessionService } from 'src/app/service/session.service';
import { UserType } from '../../constansts/user-type.model';
import {
  SidebarItemsCompany,
  SidebarItemsManager,
} from '../../constansts/sidebar-items';

@Component({
  selector: 'app-sidebar-menu',
  templateUrl: './sidebar-menu.component.html',
  styleUrls: ['./sidebar-menu.component.scss'],
  standalone: false,
})
export class SidebarMenuComponent {
  readonly isManager = this.session.userType === UserType.Manager;
  readonly sidebarItems = this.isManager
    ? SidebarItemsManager
    : SidebarItemsCompany;
  readonly user = this.session.user;

  constructor(
    private session: SessionService,
    private authService: AuthService,
  ) {}

  logout() {
    this.authService.logout();
  }
}
