import { Injectable } from '@angular/core';
import {
  HttpErrorResponse,
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
} from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SessionService } from '../service/session.service';
import { CommonUrls } from '../shared/constansts/common/common.constants';

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
  constructor(
    private router: Router,
    private session: SessionService,
    private snackBar: MatSnackBar,
  ) {}

  intercept(
    request: HttpRequest<unknown>,
    next: HttpHandler,
  ): Observable<HttpEvent<unknown>> {
    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        const expired =
          error.status === 401 && request.headers.has('authorization');
        if (expired) {
          this.session.clear();
          this.router.navigate([CommonUrls.Login]);
        }
        this.snackBar.open(
          expired
            ? 'Your session has ended. Please sign in again.'
            : this.getMessage(error),
          'Close',
          { duration: 8000 },
        );
        return throwError(() => error);
      }),
    );
  }

  private getMessage(error: HttpErrorResponse): string {
    if (error.status === 0)
      return "Can't reach the server. Check your connection and try again.";
    return (
      error.error?.message ?? 'Something went wrong. Please try again later.'
    );
  }
}
