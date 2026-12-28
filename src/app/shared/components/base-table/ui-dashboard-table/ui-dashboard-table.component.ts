import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ColumnModel } from 'src/app/shared/models/column.model';

const DATE_FIELDS = ['startDate', 'createDate'];

@Component({
  selector: 'app-ui-dashboard-table',
  templateUrl: './ui-dashboard-table.component.html',
  styleUrls: ['./ui-dashboard-table.component.scss'],
  standalone: false,
})
export class UiDashboardTableComponent {
  @Input() columns: ColumnModel[] = [];
  @Input() rows: any[] | null = [];
  @Output() goToPermissions: EventEmitter<any> = new EventEmitter();
  @Output() goToItem: EventEmitter<any> = new EventEmitter();

  sortField: string | null = null;
  isSortAsc: boolean = true;

  get sortedRows(): any[] {
    const rows = [...(this.rows ?? [])];
    if (!this.sortField) return rows;
    const direction = this.isSortAsc ? 1 : -1;
    return rows.sort((a, b) => direction * this.compare(a, b));
  }

  onSort({ field }: ColumnModel) {
    this.isSortAsc = this.sortField === field ? !this.isSortAsc : true;
    this.sortField = field;
  }

  getSortState({ field }: ColumnModel): 'ascending' | 'descending' | null {
    if (this.sortField !== field) return null;
    return this.isSortAsc ? 'ascending' : 'descending';
  }

  isDate(field: string): boolean {
    return DATE_FIELDS.includes(field);
  }

  private compare(a, b): number {
    const [first, second] = [a, b].map((row) => row[this.sortField] ?? '');
    return this.isDate(this.sortField)
      ? new Date(first || 0).getTime() - new Date(second || 0).getTime()
      : String(first).localeCompare(String(second), undefined, {
          numeric: true,
        });
  }
}
