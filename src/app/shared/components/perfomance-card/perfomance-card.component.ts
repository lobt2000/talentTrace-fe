import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
} from '@angular/core';
import { IOptions } from '../../interfaces/options.interface';
import { MoreOptionsComponent } from '../more-options/more-options.component';
import { UiProgressComponent } from '../ui/ui-progress/ui-progress.component';

@Component({
  selector: 'app-perfomance-card',
  imports: [MoreOptionsComponent, UiProgressComponent],
  templateUrl: './perfomance-card.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PerfomanceCardComponent {
  @Input({ required: true }) perfomance;
  @Input() moreOptions: Array<IOptions> = [];

  @Output() goToItem: EventEmitter<any> = new EventEmitter();
  @Output() triggerAction: EventEmitter<any> = new EventEmitter();
}
