import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  Output,
} from '@angular/core';
import { Router } from '@angular/router';
import { filter, switchMap } from 'rxjs';
import { DialogService } from 'src/app/service/dialog.service';
import { PersonPickerComponent } from 'src/app/shared/components/person-picker/person-picker.component';
import { CommonUrls } from 'src/app/shared/constansts/common/common.constants';
import { PageActions } from 'src/app/shared/constansts/page-actions.model';
import { IOptions } from 'src/app/shared/interfaces/options.interface';
import { searchPeople } from 'src/app/shared/utils/search';
import { CandidatesService } from '../../../candidates/services/candidates.service';
import { VacancyDashboardService } from '../../services/vacancy-dashboard.service';

@Component({
  selector: 'app-candidates-list',
  templateUrl: './candidates-list.component.html',
  standalone: false,
})
export class CandidatesListComponent implements OnChanges {
  @Input() id: string;
  /** The candidates picked for a vacancy that isn't saved yet. */
  @Input() draft: any[] = [];
  @Output() updateCandidate: EventEmitter<any[]> = new EventEmitter();

  readonly candidateOption: Array<IOptions> = [
    {
      type: 'delete_from_vacancy',
      name: 'Remove from vacancy',
      icon: { name: 'person_remove', color: 'red' },
    },
  ];
  candidates: any[] = [];
  query = '';
  private loadedId: string;

  constructor(
    private router: Router,
    private vacancyService: VacancyDashboardService,
    private candidatesService: CandidatesService,
    private dialogs: DialogService,
  ) {}

  ngOnChanges(): void {
    if (this.isCreation) this.candidates = this.draft ?? [];
    else if (this.loadedId !== this.id) {
      this.loadedId = this.id;
      this.vacancyService
        .onGetAllVacancyCandidates(this.id)
        .subscribe((res) => (this.candidates = res.data));
    }
  }

  get visibleCandidates() {
    return searchPeople(this.candidates, this.query);
  }

  onGoToCandidate({ id }) {
    this.router.navigate([CommonUrls.Manager, 'candidates', id], {
      queryParams: this.isCreation ? {} : { vacancyId: this.id },
    });
  }

  onRemove({ id, name }) {
    this.dialogs
      .confirm(`Remove ${name} from this vacancy?`)
      .subscribe(() =>
        this.setCandidates(this.candidates.filter((el) => el.id !== id)),
      );
  }

  onAddCandidate() {
    this.candidatesService
      .getAllCandidates()
      .pipe(
        switchMap(({ data }) =>
          this.dialogs
            .open(
              PersonPickerComponent,
              {
                title: 'Add a candidate',
                people: data,
                members: this.candidates,
                itemTitle: 'vacancy',
              },
              'large',
            )
            .afterClosed(),
        ),
        filter(Boolean),
      )
      .subscribe((candidate) =>
        this.setCandidates([...this.candidates, candidate]),
      );
  }

  /** The API links and unlinks the candidates themselves. */
  private setCandidates(candidates: any[]) {
    if (this.isCreation) {
      this.candidates = candidates;
      this.updateCandidate.emit(candidates);
      return;
    }
    this.vacancyService
      .onUpdateVacancy(this.id, { candidates: candidates.map(({ id }) => id) })
      .subscribe(() => (this.candidates = candidates));
  }

  private get isCreation(): boolean {
    return this.id === PageActions.CREATION;
  }
}
