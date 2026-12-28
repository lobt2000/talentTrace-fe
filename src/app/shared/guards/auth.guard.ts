import { Injectable } from '@angular/core';
import { Router, UrlTree } from '@angular/router';
import { SessionService } from 'src/app/service/session.service';
import { CommonUrls } from '../constansts/common/common.constants';

@Injectable({
  providedIn: 'root',
})
export class AuthGuard {
  constructor(
    private session: SessionService,
    private router: Router,
  ) {}

  canActivate(): boolean | UrlTree {
    return (
      this.session.isSignedIn || this.router.createUrlTree([CommonUrls.Login])
    );
  }
}
