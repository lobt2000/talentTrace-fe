import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, switchMap, tap } from 'rxjs';
import { CommonUrls } from '../shared/constansts/common/common.constants';
import { UserType } from '../shared/constansts/user-type.model';
import { IRequest } from '../shared/interfaces/common/common.interface';
import { IToken, SessionService } from './session.service';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(
    private http: HttpClient,
    private router: Router,
    private session: SessionService,
  ) {}

  logout() {
    this.session.clear();
    this.router.navigate(['home']);
  }

  signUpCompany(body): Observable<IRequest> {
    return this.startSession(
      this.http.post<IToken>('/api/v1/signUpCompany', body),
    );
  }

  /** The company has to accept the manager first, so this doesn't sign in. */
  signUpManager(body): Observable<IRequest> {
    return this.http.post<IRequest>('/api/v1/signUpManager', body);
  }

  loginByCompany(body): Observable<IRequest> {
    return this.startSession(
      this.http.post<IToken>('/api/v1/loginByCompany', body),
    );
  }

  loginUser(body): Observable<IRequest> {
    return this.startSession(
      this.http.post<IToken>('/api/v1/loginByUser', body),
    );
  }

  /** Redeems the one-time invite link a company sends to its manager. */
  updateManagerPass(body): Observable<IRequest> {
    return this.startSession(
      this.http.patch<IToken>('/api/v1/updateManagerPassword', body),
    );
  }

  private startSession(request: Observable<IToken>): Observable<IRequest> {
    return request.pipe(
      tap((token) => this.session.setToken(token)),
      switchMap(() => this.http.get<IRequest>('/api/v1/users')),
      tap(({ data }) => {
        this.session.setUser(data);
        this.router.navigate([
          data.role === UserType.Company
            ? CommonUrls.Company
            : CommonUrls.Manager,
        ]);
      }),
    );
  }
}
