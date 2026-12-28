import { Component, Input, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { forkJoin } from 'rxjs';
import { CandidatesService } from 'src/app/layout/manager/candidates/services/candidates.service';
import { DialogService } from 'src/app/service/dialog.service';
import { SessionService } from 'src/app/service/session.service';
import { averageScore } from 'src/app/shared/utils/scores';
import { CommentsComponent } from '../../comments/comments.component';
import { FileFieldComponent } from '../../file-field/file-field.component';
import {
  IOption,
  OptionFormComponent,
} from '../../option-form/option-form.component';
import { UiProgressComponent } from '../../ui/ui-progress/ui-progress.component';

/** The interview stages a candidate went through for each vacancy. */
@Component({
  selector: 'app-inteviewing-stage',
  templateUrl: './inteviewing-stage.component.html',
  styleUrls: ['./inteviewing-stage.component.scss'],
  imports: [
    FormsModule,
    MatExpansionModule,
    MatFormFieldModule,
    MatIconModule,
    MatSelectModule,
    CommentsComponent,
    FileFieldComponent,
    OptionFormComponent,
    UiProgressComponent,
  ],
})
export class InteviewingStageComponent implements OnInit {
  @Input() id: string;
  @Input() vacancies: any[] = [];
  /** The vacancy to start with. */
  @Input() vacancyId?: string;

  stages: any[] = [];
  stageOptions: IOption[] = [];
  scoreOptions: IOption[] = [];
  isAddingStage = false;
  /** The stage that a score is being added to. */
  scoredStage: any = null;
  hasChanges = false;

  constructor(
    private candidatesService: CandidatesService,
    private dialogs: DialogService,
    private session: SessionService,
  ) {}

  ngOnInit(): void {
    if (!this.vacancies.some(({ id }) => id === this.vacancyId))
      this.vacancyId = this.vacancies[0]?.id;
    this.loadOptions();
    this.loadStages();
  }

  /** Stages without a vacancy come from older versions of the app. */
  get visibleStages(): any[] {
    return this.stages.filter(
      (stage) => !stage.vacancyId || stage.vacancyId === this.vacancyId,
    );
  }

  /** The API refuses changes from managers outside the hiring team. */
  get canEdit(): boolean {
    return !!this.vacancies
      .find(({ id }) => id === this.vacancyId)
      ?.managers?.some(({ id }) => id === this.session.user?.id);
  }

  names(items: { name: string }[] = []): string[] {
    return items.map(({ name }) => name);
  }

  createStageOption = (option: IOption) =>
    this.candidatesService.createStageOption(option);
  createScoreOption = (option: IOption) =>
    this.candidatesService.createScoreOption(option);

  onAddStage(option: IOption) {
    this.stages.push({ ...option, vacancyId: this.vacancyId, scores: [] });
    this.isAddingStage = false;
    this.onChange();
  }

  onAddScore(score) {
    const stage = this.scoredStage;
    stage.scores = [...(stage.scores ?? []), score];
    stage.averageScore = averageScore(stage.scores);
    this.scoredStage = null;
    this.onChange();
  }

  onRemoveScore(stage, score) {
    stage.scores = stage.scores.filter((el) => el !== score);
    stage.averageScore = averageScore(stage.scores);
    this.onChange();
  }

  onChangeFile(stage, data: string | null) {
    stage.file = data ? { data } : null;
    this.onChange();
  }

  onDeleteStage(stage) {
    this.dialogs
      .confirm(`Delete the stage "${stage.name}" with its scores and file?`)
      .subscribe(() => {
        this.stages = this.stages.filter((el) => el !== stage);
        this.onChange();
      });
  }

  onSave() {
    const body = new FormData();
    body.append('candidate', JSON.stringify({ stages: this.stages }));
    this.candidatesService.updateCandidate(this.id, body).subscribe(() => {
      this.hasChanges = false;
      this.loadOptions();
    });
  }

  loadStages() {
    this.candidatesService
      .getCandidate(this.id, 'stages')
      .subscribe(({ data }) => {
        this.stages = data.stages;
        this.hasChanges = false;
      });
  }

  private onChange() {
    this.hasChanges = true;
  }

  private loadOptions() {
    forkJoin([
      this.candidatesService.getAllStageOptions(),
      this.candidatesService.getAllScoreOptions(),
    ]).subscribe(([stages, scores]) => {
      this.stageOptions = stages.data;
      this.scoreOptions = scores.data;
    });
  }
}
