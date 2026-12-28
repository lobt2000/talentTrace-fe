import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { IOptions } from '../../interfaces/options.interface';

@Component({
  selector: 'app-more-options',
  imports: [MatIconModule, MatMenuModule],
  template: `
    <button
      type="button"
      class="icon-btn"
      aria-label="More actions"
      [matMenuTriggerFor]="menu"
      (click)="$event.stopPropagation()"
    >
      <mat-icon>more_vert</mat-icon>
    </button>
    <mat-menu #menu="matMenu">
      @for (option of optionsList; track option.type) {
        <button mat-menu-item (click)="triggerAction.emit(option)">
          <mat-icon>{{ option.icon.name }}</mat-icon>
          {{ option.name }}
        </button>
      }
    </mat-menu>
  `,
})
export class MoreOptionsComponent {
  @Input() optionsList: Array<IOptions> = [];
  @Output() triggerAction: EventEmitter<IOptions> = new EventEmitter();
}
