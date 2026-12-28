import { Injectable } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { ComponentType } from '@angular/cdk/portal';
import { Observable, filter } from 'rxjs';
import { ConfirmationModalComponent } from '../shared/components/modals/confirmation-modal/confirmation-modal.component';
import { IConfirmationData } from '../shared/interfaces/common/common-confirmation-modal.interface';

const SIZES = { small: '480px', large: '960px' };

@Injectable({
  providedIn: 'root',
})
export class DialogService {
  constructor(private dialog: MatDialog) {}

  open<T>(
    component: ComponentType<T>,
    data: unknown,
    size: keyof typeof SIZES = 'small',
  ): MatDialogRef<T> {
    this.dialog.closeAll();
    return this.dialog.open(component, {
      width: SIZES[size],
      maxWidth: '94vw',
      maxHeight: '90vh',
      data,
    });
  }

  /** Emits only when the user confirms. */
  confirm(text: string): Observable<true> {
    return this.openMessage({ text, title: 'Please confirm' }).pipe(
      filter((answer): answer is true => answer === true),
    );
  }

  message(text: string, title = 'Something is missing'): Observable<unknown> {
    return this.openMessage({ text, title, withoutButtonCancel: true });
  }

  private openMessage(data: IConfirmationData): Observable<unknown> {
    return this.open(ConfirmationModalComponent, data).afterClosed();
  }
}
