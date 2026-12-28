import { Component, EventEmitter, Input, Output } from '@angular/core';
import { IOptions } from '../../interfaces/options.interface';

@Component({
  selector: 'app-collapse-item-list',
  templateUrl: './collapse-item-list.component.html',
  styleUrls: ['./collapse-item-list.component.scss'],
  standalone: false,
})
export class CollapseItemListComponent {
  @Input() title: string = '';
  @Input() noItems: string = 'items';
  @Input() itemsList: any[] = [];
  @Input() moreOptions: Array<IOptions> = [];
  /** Shows a button for adding the first item. */
  @Input() canAdd: boolean = false;
  @Output() goToItem: EventEmitter<any> = new EventEmitter();
  @Output() addItem: EventEmitter<any> = new EventEmitter();
  @Output() triggerOption: EventEmitter<any> = new EventEmitter();

  getDetails(item): string {
    return [
      item.fullPosition ?? item.position,
      item.employmentType?.name,
      item.city,
    ]
      .filter((detail) => typeof detail === 'string' && detail)
      .join(' · ');
  }
}
