import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
} from '@angular/common/http';
import { Observable } from 'rxjs';
import { SessionService } from '../service/session.service';

@Injectable()
export class TokenInterceptor implements HttpInterceptor {
  constructor(private session: SessionService) {}

  intercept(
    request: HttpRequest<unknown>,
    next: HttpHandler,
  ): Observable<HttpEvent<unknown>> {
    const token = this.session.token;
    // Only our own API may see the token
    if (!token || !/^\/?api\//.test(request.url)) return next.handle(request);

    return next.handle(
      request.clone({
        setHeaders: {
          authorization: `${token.token_type} ${token.access_token}`,
        },
      }),
    );
  }
}
