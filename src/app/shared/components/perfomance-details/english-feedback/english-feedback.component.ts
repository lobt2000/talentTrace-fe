import { Component, Input } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { MatSelectModule } from '@angular/material/select';
import {
  ENGLISH_LEVELS,
  ENGLISH_TESTS,
  IEnglishTest,
  averageEnglishLevel,
  percentOf,
  testLevel,
} from 'src/app/shared/utils/english-level';
import { decodeLegacyHtml } from 'src/app/shared/utils/html';
import { RichTextComponent } from '../../rich-text/rich-text.component';
import { UiProgressComponent } from '../../ui/ui-progress/ui-progress.component';

const STAGES = [
  { id: 0, name: 'Speaking', type: 'SPEAK' },
  { id: 1, name: 'Use of English (Grammar & Vocabulary)', type: 'TEST' },
  { id: 2, name: 'Listening', type: 'TEST' },
  { id: 3, name: 'Reading', type: 'TEST' },
  { id: 4, name: 'Writing', type: 'TEST' },
];

const MAX_STAGES = 2;

/** Changes the feedback it is given; the review page saves it. */
@Component({
  selector: 'app-english-feedback',
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatMenuModule,
    MatSelectModule,
    RichTextComponent,
    UiProgressComponent,
  ],
  templateUrl: './english-feedback.component.html',
  styleUrls: ['./english-feedback.component.scss'],
})
export class EnglishFeedbackComponent {
  @Input({ required: true }) feedback;
  @Input() canEdit = false;

  readonly levels = ENGLISH_LEVELS;
  readonly tests = ENGLISH_TESTS;
  /** The test whose points are being entered. */
  newTest: any = null;
  decode = decodeLegacyHtml;

  pointsForm = this.fb.group(
    {
      correctPoints: [
        null as number | null,
        [Validators.required, Validators.min(0)],
      ],
      totalPoints: [
        null as number | null,
        [Validators.required, Validators.min(1)],
      ],
    },
    {
      validators: ({ value }) =>
        value.correctPoints > value.totalPoints ? { tooMany: true } : null,
    },
  );

  constructor(private fb: FormBuilder) {}

  get availableStages() {
    return this.feedback.scores.length < MAX_STAGES
      ? STAGES.filter(
          ({ id }) => !this.feedback.scores.some((el) => el.id === id),
        )
      : [];
  }

  onAddStage(stage) {
    if (stage.type === 'TEST') {
      this.pointsForm.reset();
      this.newTest = stage;
    } else this.setStages([...this.feedback.scores, { ...stage }]);
  }

  onAddTest() {
    this.pointsForm.markAllAsTouched();
    if (this.pointsForm.invalid) return;
    this.setStages([
      ...this.feedback.scores,
      { ...this.newTest, ...this.pointsForm.getRawValue() },
    ]);
    this.newTest = null;
  }

  onRemoveStage(stage) {
    this.setStages(this.feedback.scores.filter((el) => el !== stage));
  }

  onSelectLevel(stage, level: string) {
    stage.level = level;
    this.setStages(this.feedback.scores);
  }

  onSelectTest(stage, id: number) {
    const test: IEnglishTest = this.tests.find((el) => el.id === id);
    stage.testType = test;
    this.onSelectLevel(stage, testLevel(this.getPercent(stage), test));
  }

  getPercent({ correctPoints, totalPoints }): number {
    return percentOf(correctPoints, totalPoints);
  }

  private setStages(stages) {
    this.feedback.scores = [...stages].sort((a, b) => a.id - b.id);
    this.feedback.averageLevel =
      averageEnglishLevel(stages.map(({ level }) => level)) ?? undefined;
  }
}
