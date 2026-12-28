import { Component, Input, OnChanges, OnInit } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { concatMap, map, of, switchMap } from 'rxjs';
import { BreadcrumbsService } from 'src/app/service/breadcrumbs.service';
import { DialogService } from 'src/app/service/dialog.service';
import { SessionService } from 'src/app/service/session.service';
import { PageActions } from 'src/app/shared/constansts/page-actions.model';
import { IBreadcrumb } from 'src/app/shared/interfaces/ui-breadcrumbs.interface';
import { CandidatesService } from '../../candidates/services/candidates.service';
import { VacancyDashboardService } from '../services/vacancy-dashboard.service';

const DETAILS_TAB = 1;

@Component({
  selector: 'app-vacancy-details',
  templateUrl: './vacancy-details.component.html',
  standalone: false,
})
export class VacancyDetailsComponent implements OnInit, OnChanges {
  /** From the URL; it changes from 'Creation' to the real id after saving. */
  @Input() id = '';
  readonly defaultBreadcrumb: IBreadcrumb = {
    label: 'Dashboard',
    value: 'dashboard',
    link: '/manager/vacancy-dashboard',
  };
  select: number = DETAILS_TAB;
  managers: Array<any> = [];
  vacancy_form: UntypedFormGroup;
  vacancy_details: any = null;

  constructor(
    private breadcrumbsService: BreadcrumbsService,
    private dialogs: DialogService,
    private vacancyService: VacancyDashboardService,
    private candidateService: CandidatesService,
    private session: SessionService,
  ) {}

  ngOnInit(): void {
    this.vacancyService
      .onGetAllManagers()
      .subscribe((res) => (this.managers = res.data));
  }

  ngOnChanges(): void {
    if (this.isCreation) {
      this.setDetails({ managers: [this.session.user], candidates: [] });
      return;
    }
    this.vacancyService
      .onGetVacancyDetails(this.id)
      .subscribe((res) => this.setDetails(res.data));
  }

  onSave() {
    this.vacancy_form.markAllAsTouched();
    if (this.vacancy_form.invalid) {
      this.select = DETAILS_TAB;
      this.dialogs.message('Please fill in all the job details.');
      return;
    }
    if (!this.vacancy_details.managers.length) {
      this.dialogs.message('Add at least one manager to the hiring team.');
      return;
    }

    const { managers, candidates } = this.vacancy_details;
    this.vacancyService
      .onCreateVacancy({
        ...this.vacancy_form.getRawValue(),
        managers: managers.map((el) => el.id),
      })
      .pipe(
        concatMap(({ data }) =>
          (candidates.length
            ? this.candidateService.updateAllCandidates(data.id, {
                candidates: candidates.map((el) => el.id),
              })
            : of(null)
          ).pipe(map(() => data.id)),
        ),
      )
      .subscribe((id) => this.vacancyService.navigateToItem(id));
  }

  onEditForm(changes) {
    this.vacancyService
      .onUpdateVacancy(this.id, changes)
      .subscribe(() =>
        this.setDetails({ ...this.vacancy_details, ...changes }),
      );
  }

  onChangeTeam(managers: any[]) {
    if (!managers.length) {
      this.dialogs.message('A vacancy needs at least one manager.');
      return;
    }
    if (this.isCreation) {
      this.vacancy_details.managers = managers;
      return;
    }
    this.vacancyService
      .onUpdateVacancy(this.id, { managers: managers.map((el) => el.id) })
      .subscribe(() => (this.vacancy_details.managers = managers));
  }

  onDelete() {
    this.dialogs
      .confirm('Delete this vacancy? Its candidates stay in your list.')
      .pipe(switchMap(() => this.vacancyService.onDeleteVacancy(this.id)))
      .subscribe(() => this.vacancyService.navigateToItem());
  }

  get title(): string {
    return this.isCreation
      ? 'New vacancy'
      : (this.vacancy_details?.name ?? 'Vacancy');
  }

  get isCreation(): boolean {
    return this.id === PageActions.CREATION;
  }

  /** The API refuses changes from managers outside the hiring team. */
  get canEdit(): boolean {
    return !!this.vacancy_details?.managers?.some(
      ({ id }) => id === this.session.user?.id,
    );
  }

  private setDetails(details) {
    this.vacancy_details = details;
    this.breadcrumbsService.setTrail({ label: this.title, value: this.id });
  }
}
