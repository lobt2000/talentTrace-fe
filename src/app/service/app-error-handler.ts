import { HttpErrorResponse } from '@angular/common/http';
import { ErrorHandler, Injectable } from '@angular/core';

/** Failed requests are already shown to the user by the ErrorInterceptor. */
@Injectable()
export class AppErrorHandler extends ErrorHandler {
  override handleError(error: any) {
    if ((error?.rejection ?? error) instanceof HttpErrorResponse) return;
    super.handleError(error);
  }
}
