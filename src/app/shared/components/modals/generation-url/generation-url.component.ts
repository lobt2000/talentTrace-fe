import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { DatePipe } from '@angular/common';
import { ClipboardModule } from '@angular/cdk/clipboard';
import { MatIconModule } from '@angular/material/icon';

export interface IInvite {
  id: string;
  token: string;
  expiresAt: string;
}

@Component({
  selector: 'app-generation-url',
  templateUrl: './generation-url.component.html',
  imports: [DatePipe, MatDialogModule, ClipboardModule, MatIconModule],
})
export class GenerationUrlComponent {
  readonly url: string;
  isCopy: boolean = false;

  constructor(@Inject(MAT_DIALOG_DATA) public data: IInvite) {
    const { id, token } = data;
    this.url = `${location.origin}/managerRegistration?${new URLSearchParams({ id, token })}`;
  }
}
