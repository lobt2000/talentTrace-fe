import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { BreadcrumbsService } from 'src/app/service/breadcrumbs.service';
import { CommonUrls } from 'src/app/shared/constansts/common/common.constants';
import { PageActions } from 'src/app/shared/constansts/page-actions.model';
import { CandidatesService } from '../candidates/services/candidates.service';
import { VacancyDashboardService } from './services/vacancy-dashboard.service';

@Component({
  selector: 'app-vacancy-dashboard',
  templateUrl: './vacancy-dashboard.component.html',
  standalone: false,
})
export class VacancyDashboardComponent implements OnInit {
  vacancy_list: any[] = [];
  /** Candidates who aren't on any vacancy yet. */
  candidates_list: any[] = [];
  readonly defaultBreadcrumb = {
    label: 'Dashboard',
    value: 'dashboard',
    link: '/manager/vacancy-dashboard',
  };

  constructor(
    private breadcrumbsService: BreadcrumbsService,
    private router: Router,
    private vacancyService: VacancyDashboardService,
    private candidatesService: CandidatesService,
  ) {}

  ngOnInit(): void {
    this.breadcrumbsService.setTrail();
    this.vacancyService
      .onGetAllVacancies()
      .subscribe((res) => (this.vacancy_list = res.data));
    this.candidatesService
      .getAllCandidates()
      .subscribe(
        (res) =>
          (this.candidates_list = res.data.filter(
            (el) => !el.vacanciesIds?.length,
          )),
      );
  }

  onOpenVacancy(id: string = PageActions.CREATION) {
    this.vacancyService.navigateToItem(id);
  }

  onOpenCandidate(id: string = PageActions.CREATION) {
    this.router.navigate([CommonUrls.Manager, 'candidates', id]);
  }
}
