import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import {
  IPersonChange,
  PersonEventTitle,
} from '../../models/person-change.interface';
import { OptionTypeKeys } from 'src/app/shared/constansts/optionType.model';
import { ImageSrcPipe } from 'src/app/shared/pipes/image-src.pipe';

@Component({
  selector: 'app-person-card',
  imports: [MatIconModule, ImageSrcPipe],
  templateUrl: './person-card.component.html',
})
export class PersonCardComponent {
  /** Offers to add the person instead of changing or removing them. */
  @Input() isChangingMember: boolean = false;
  @Input({ required: true }) person;
  @Input() itemTitle: string = 'team';
  @Input() isAvailableUpdate: boolean = true;
  @Output() triggerEvent: EventEmitter<Partial<IPersonChange>> =
    new EventEmitter();

  onTriggerEvent(type: OptionTypeKeys) {
    this.triggerEvent.emit({
      type,
      title: PersonEventTitle[type],
      member: this.person,
    });
  }
}
