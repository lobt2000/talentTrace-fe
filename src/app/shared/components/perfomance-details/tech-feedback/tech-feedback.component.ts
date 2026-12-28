import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { EmployeeDashboardService } from 'src/app/layout/manager/employee-dashboard/services/employee-dashboard.service';
import { decodeLegacyHtml } from 'src/app/shared/utils/html';
import { averageScore } from 'src/app/shared/utils/scores';
import { FileFieldComponent } from '../../file-field/file-field.component';
import {
  IOption,
  OptionFormComponent,
} from '../../option-form/option-form.component';
import { RichTextComponent } from '../../rich-text/rich-text.component';
import { UiProgressComponent } from '../../ui/ui-progress/ui-progress.component';

/** Changes the feedback it is given; the review page saves it. */
@Component({
  selector: 'app-tech-feedback',
  imports: [
    MatIconModule,
    FileFieldComponent,
    OptionFormComponent,
    RichTextComponent,
    UiProgressComponent,
  ],
  templateUrl: './tech-feedback.component.html',
  styleUrls: ['./tech-feedback.component.scss'],
})
export class TechFeedbackComponent implements OnInit {
  @Input({ required: true }) feedback;
  @Input() canEdit = false;
  @Output() fileChange = new EventEmitter<string | null>();

  isAddingScore = false;
  scoreOptions: IOption[] = [];
  decode = decodeLegacyHtml;

  constructor(private employeeService: EmployeeDashboardService) {}

  ngOnInit(): void {
    this.employeeService
      .getAllScoreOptions()
      .subscribe(({ data }) => (this.scoreOptions = data));
  }

  createOption = (option: IOption) =>
    this.employeeService.createScoreOption(option);

  get scoreNames(): string[] {
    return this.feedback.scores.map(({ name }) => name);
  }

  onAddScore(score) {
    this.setScores([...this.feedback.scores, score]);
    this.isAddingScore = false;
  }

  onRemoveScore(score) {
    this.setScores(this.feedback.scores.filter((el) => el !== score));
  }

  private setScores(scores) {
    this.feedback.scores = scores;
    this.feedback.averageLevel = String(averageScore(scores));
  }
}
