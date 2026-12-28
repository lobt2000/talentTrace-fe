import { Component, Input, OnChanges } from '@angular/core';
import { Router } from '@angular/router';
import { MatTabsModule } from '@angular/material/tabs';
import { TranslatePipe } from '@ngx-translate/core';
import { switchMap } from 'rxjs';
import { CandidatesService } from 'src/app/layout/manager/candidates/services/candidates.service';
import { BreadcrumbsService } from 'src/app/service/breadcrumbs.service';
import { DialogService } from 'src/app/service/dialog.service';
import { CommonUrls } from '../../constansts/common/common.constants';
import { PageActions } from '../../constansts/page-actions.model';
import { IBreadcrumb } from '../../interfaces/ui-breadcrumbs.interface';
import { SharedModule } from '../../shared.module';
import { CandidateProfileComponent } from './candidate-profile/candidate-profile.component';
import { InteviewingStageComponent } from './inteviewing-stage/inteviewing-stage.component';

@Component({
  selector: 'app-candidate-details',
  imports: [
    SharedModule,
    MatTabsModule,
    TranslatePipe,
    CandidateProfileComponent,
    InteviewingStageComponent,
  ],
  templateUrl: './candidate-details.component.html',
})
export class CandidateDetailsComponent implements OnChanges {
  /** From the URL; it changes from 'Creation' to the real id after saving. */
  @Input() id = '';
  /** From the URL: the vacancy whose interviews to show first. */
  @Input() vacancyId?: string;

  readonly defaultBreadcrumb: IBreadcrumb = {
    label: 'Candidates',
    value: 'candidates',
    link: '/manager/candidates',
  };
  candidate_details: any = null;

  constructor(
    private breadcrumbsService: BreadcrumbsService,
    private dialogs: DialogService,
    private candidatesService: CandidatesService,
    private router: Router,
  ) {}

  ngOnChanges(): void {
    if (this.isCreation) this.setDetails({});
    else this.loadCandidate();
  }

  onSave(body: FormData) {
    if (this.isCreation)
      this.candidatesService
        .createCandidate(body)
        .subscribe(({ data }) => this.openPage(data.id));
    else
      this.candidatesService
        .updateCandidate(this.id, body)
        .subscribe(() => this.loadCandidate());
  }

  onDelete() {
    this.dialogs
      .confirm('Delete this candidate and all their interview stages?')
      .pipe(switchMap(() => this.candidatesService.deleteCandidate(this.id)))
      .subscribe(() => this.openPage());
  }

  get isCreation(): boolean {
    return this.id === PageActions.CREATION;
  }

  get title(): string {
    return this.isCreation
      ? 'New candidate'
      : (this.candidate_details?.name ?? 'Candidate');
  }

  private loadCandidate() {
    this.candidatesService
      .getCandidate(this.id, 'form')
      .subscribe(({ data }) => this.setDetails(data));
  }

  private setDetails(details) {
    this.candidate_details = details;
    this.breadcrumbsService.setTrail({ label: this.title, value: this.id });
  }

  private openPage(...id: string[]) {
    this.router.navigate([CommonUrls.Manager, 'candidates', ...id]);
  }
}
