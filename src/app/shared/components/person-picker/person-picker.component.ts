import { Component, Inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { PersonCardComponent } from 'src/app/layout/manager/vacancy-dashboard/shared/components/person-card/person-card.component';
import { UiSearchComponent } from '../ui/ui-search/ui-search.component';
import { searchPeople } from '../../utils/search';

export interface IPersonPicker {
  title: string;
  people: any[];
  /** People who are already picked and so are not offered. */
  members: any[];
  itemTitle: string;
}

/** Closes with the picked person. */
@Component({
  selector: 'app-person-picker',
  imports: [
    MatDialogModule,
    MatIconModule,
    PersonCardComponent,
    UiSearchComponent,
  ],
  template: `
    <h2 mat-dialog-title>{{ data.title }}</h2>
    <mat-dialog-content>
      <app-ui-search (changed)="query = $event"></app-ui-search>
      <div class="card-grid">
        @for (person of people; track person.id) {
          <app-person-card
            [isChangingMember]="true"
            [person]="person"
            [itemTitle]="data.itemTitle"
            (triggerEvent)="dialogRef.close(person)"
          ></app-person-card>
        } @empty {
          <p class="empty">There is nobody to add</p>
        }
      </div>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button type="button" class="btn" mat-dialog-close>Close</button>
    </mat-dialog-actions>
  `,
  styles: '.card-grid { margin-top: 16px; }',
})
export class PersonPickerComponent {
  query = '';

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: IPersonPicker,
    public dialogRef: MatDialogRef<PersonPickerComponent>,
  ) {}

  get people(): any[] {
    const taken = new Set(this.data.members.map(({ id }) => id));
    return searchPeople(this.data.people, this.query).filter(
      ({ id }) => !taken.has(id),
    );
  }
}
