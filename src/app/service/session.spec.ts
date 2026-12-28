import { HTTP_INTERCEPTORS, HttpClient } from '@angular/common/http';
import { HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router, UrlTree } from '@angular/router';
import { ErrorInterceptor } from '../interceptors/error.interceptor';
import { LoadingInterceptor } from '../interceptors/loading.interceptor';
import { TokenInterceptor } from '../interceptors/token.interceptor';
import { UserType } from '../shared/constansts/user-type.model';
import { AuthGuard } from '../shared/guards/auth.guard';
import { IsCompanyGuard } from '../shared/guards/is-company.guard';
import { IsManagerGuard } from '../shared/guards/is-manager.guard';
import { testProviders } from '../testing/providers';
import { AuthService } from './auth.service';
import { LoadingService } from './loading.service';
import { SessionService } from './session.service';

describe('Session', () => {
  let http: HttpClient;
  let requests: HttpTestingController;
  let session: SessionService;
  let navigate: jasmine.Spy;
  let openSnackBar: jasmine.Spy;
  const token = { access_token: 'abc', token_type: 'Bearer' };

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        ...testProviders(),
        ...[LoadingInterceptor, TokenInterceptor, ErrorInterceptor].map(
          (useClass) => ({
            provide: HTTP_INTERCEPTORS,
            useClass,
            multi: true,
          }),
        ),
      ],
    });
    http = TestBed.inject(HttpClient);
    requests = TestBed.inject(HttpTestingController);
    session = TestBed.inject(SessionService);
    navigate = spyOn(TestBed.inject(Router), 'navigate').and.resolveTo(true);
    openSnackBar = spyOn(TestBed.inject(MatSnackBar), 'open');
  });

  afterEach(() => {
    requests.verify();
    localStorage.clear();
  });

  const signIn = (role: UserType) => {
    session.setToken(token);
    session.setUser({ id: '1', role });
  };

  it('signs a manager in and opens their area', () => {
    TestBed.inject(AuthService).loginUser({ email: 'a@b.c' }).subscribe();
    requests.expectOne('/api/v1/loginByUser').flush(token);
    const user = requests.expectOne('/api/v1/users');
    expect(user.request.headers.get('authorization')).toBe('Bearer abc');
    user.flush({ data: { id: '1', role: UserType.Manager } });

    expect(session.isSignedIn).toBeTrue();
    expect(session.user.id).toBe('1');
    expect(navigate).toHaveBeenCalledWith(['manager']);
  });

  it('does not sign in a manager who still waits for the company', () => {
    TestBed.inject(AuthService).signUpManager({}).subscribe();
    requests.expectOne('/api/v1/signUpManager').flush({});
    expect(session.isSignedIn).toBeFalse();
  });

  it('keeps the token away from other addresses', () => {
    signIn(UserType.Manager);
    http.get('https://example.com/api/v1/x').subscribe();
    const { request } = requests.expectOne('https://example.com/api/v1/x');
    expect(request.headers.has('authorization')).toBeFalse();
  });

  it('ends the session when the API no longer accepts the token', () => {
    signIn(UserType.Manager);
    http.get('/api/v1/x').subscribe({ error: () => {} });
    requests
      .expectOne('/api/v1/x')
      .flush({}, { status: 401, statusText: 'Unauthorized' });
    expect(session.isSignedIn).toBeFalse();
    expect(navigate).toHaveBeenCalledWith(['login']);
  });

  it('shows the message of the API and stays signed in on other errors', () => {
    signIn(UserType.Manager);
    http.get('/api/v1/x').subscribe({ error: () => {} });
    requests
      .expectOne('/api/v1/x')
      .flush({ message: 'Not yours' }, { status: 403, statusText: 'No' });
    expect(openSnackBar.calls.mostRecent().args[0]).toBe('Not yours');
    expect(session.isSignedIn).toBeTrue();
  });

  it('shows the loader until the last request ends', async () => {
    const states: boolean[] = [];
    TestBed.inject(LoadingService).loading$.subscribe((el) => states.push(el));
    http.get('/api/v1/a').subscribe();
    http.get('/api/v1/b').subscribe();
    await new Promise((resolve) => setTimeout(resolve, 20));
    requests.expectOne('/api/v1/a').flush({});
    await new Promise((resolve) => setTimeout(resolve, 200));
    expect(states.at(-1)).toBeTrue();
    requests.expectOne('/api/v1/b').flush({});
    await new Promise((resolve) => setTimeout(resolve, 200));
    expect(states.at(-1)).toBeFalse();
  });

  it('survives broken data in the storage', () => {
    localStorage.setItem('userAuth', '{oops');
    expect(session.isSignedIn).toBeFalse();
  });

  it('signs out without forgetting the language', () => {
    signIn(UserType.Company);
    localStorage.setItem('langId', '1');
    TestBed.inject(AuthService).logout();
    expect(session.isSignedIn).toBeFalse();
    expect(localStorage.getItem('langId')).toBe('1');
  });

  it('guards the two areas', () => {
    const [auth, company, manager] = [
      AuthGuard,
      IsCompanyGuard,
      IsManagerGuard,
    ].map((guard) => TestBed.inject<{ canActivate(): any }>(guard as any));
    const target = (result: UrlTree) => result.toString();

    expect(target(auth.canActivate())).toBe('/login');
    signIn(UserType.Manager);
    expect(auth.canActivate()).toBeTrue();
    expect(manager.canActivate()).toBeTrue();
    expect(target(company.canActivate())).toBe('/manager');
    signIn(UserType.Company);
    expect(company.canActivate()).toBeTrue();
    expect(target(manager.canActivate())).toBe('/company');
  });
});
