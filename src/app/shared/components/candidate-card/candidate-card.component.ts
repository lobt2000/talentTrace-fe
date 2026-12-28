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
import { ImageSrcPipe } from '../../pipes/image-src.pipe';

@Component({
  selector: 'app-candidate-card',
  imports: [MoreOptionsComponent, UiProgressComponent, ImageSrcPipe],
  templateUrl: './candidate-card.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CandidateCardComponent {
  @Input({ required: true }) candidate;
  @Input() vacancyId: string = '';
  @Input() moreOptions: Array<IOptions> = [];

  @Output() goToItem: EventEmitter<any> = new EventEmitter();
  @Output() triggerAction: EventEmitter<any> = new EventEmitter();

  /** The stage held for this vacancy, or else the first one. */
  get stage() {
    const stages = this.candidate?.stages ?? [];
    return (
      stages.find((el) => el.vacancyId === this.vacancyId) ?? stages[0] ?? null
    );
  }
}
