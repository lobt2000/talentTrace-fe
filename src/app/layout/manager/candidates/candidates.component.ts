import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { switchMap } from 'rxjs';
import { BreadcrumbsService } from 'src/app/service/breadcrumbs.service';
import { DialogService } from 'src/app/service/dialog.service';
import { PageActions } from 'src/app/shared/constansts/page-actions.model';
import { IOptions } from 'src/app/shared/interfaces/options.interface';
import { searchPeople } from 'src/app/shared/utils/search';
import { CandidatesService } from './services/candidates.service';

@Component({
  selector: 'app-candidates',
  templateUrl: './candidates.component.html',
  standalone: false,
})
export class CandidatesComponent implements OnInit {
  readonly defaultBreadcrumb = {
    label: 'Candidates',
    value: 'candidates',
    link: '/manager/candidates',
  };
  readonly candidateOption: Array<IOptions> = [
    {
      type: 'delete',
      name: 'Delete permanently',
      icon: { name: 'delete_forever', color: 'red' },
    },
  ];
  candidates: any[] = [];
  query = '';

  constructor(
    private breadcrumbsService: BreadcrumbsService,
    private router: Router,
    private route: ActivatedRoute,
    private candidatesService: CandidatesService,
    private dialogs: DialogService,
  ) {}

  ngOnInit(): void {
    this.breadcrumbsService.setTrail();
    this.candidatesService
      .getAllCandidates()
      .subscribe((res) => (this.candidates = res.data));
  }

  get visibleCandidates() {
    return searchPeople(this.candidates, this.query);
  }

  onGoToCandidate({ id }) {
    this.router.navigate([id], { relativeTo: this.route });
  }

  onAddCandidate() {
    this.onGoToCandidate({ id: PageActions.CREATION });
  }

  onDelete({ id, name }) {
    this.dialogs
      .confirm(`Delete ${name} and all their interview stages?`)
      .pipe(switchMap(() => this.candidatesService.deleteCandidate(id)))
      .subscribe(
        () => (this.candidates = this.candidates.filter((el) => el.id !== id)),
      );
  }
}
