import { Injectable } from '@angular/core';
import { Router, UrlTree } from '@angular/router';
import { SessionService } from 'src/app/service/session.service';
import { CommonUrls } from '../constansts/common/common.constants';
import { UserType } from '../constansts/user-type.model';

@Injectable({
  providedIn: 'root',
})
export class IsManagerGuard {
  constructor(
    private session: SessionService,
    private router: Router,
  ) {}

  /** Sends the other kind of account to its own area. */
  canActivate(): boolean | UrlTree {
    return (
      this.session.userType === UserType.Manager ||
      this.router.createUrlTree([CommonUrls.Company])
    );
  }
}
