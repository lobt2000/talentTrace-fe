import { Component, Input } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { getColorPlate } from '../../../constansts/progress-color-plate';

@Component({
  selector: 'app-ui-progress',
  templateUrl: './ui-progress.component.html',
  styleUrls: ['./ui-progress.component.scss'],
  imports: [DecimalPipe],
})
export class UiProgressComponent {
  @Input({ required: true }) progressValue: number;
  @Input({ required: true }) totalValue: number;
  @Input() title: string = '';

  get culculatePercent(): number {
    return (100 * this.progressValue) / this.totalValue || 0;
  }

  get getProgressBgColor(): string {
    return getColorPlate(this.culculatePercent);
  }
}
