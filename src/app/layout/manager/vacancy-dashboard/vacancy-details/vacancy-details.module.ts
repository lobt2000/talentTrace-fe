import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatTabsModule } from '@angular/material/tabs';
import { TranslatePipe } from '@ngx-translate/core';
import { SharedModule } from 'src/app/shared/shared.module';
import { CandidateCardComponent } from 'src/app/shared/components/candidate-card/candidate-card.component';
import { RichTextComponent } from 'src/app/shared/components/rich-text/rich-text.component';
import { UiSearchComponent } from 'src/app/shared/components/ui/ui-search/ui-search.component';
import { PersonCardComponent } from '../shared/components/person-card/person-card.component';
import { VacancyDetailsRoutingModule } from './vacancy-dasboard.routing';
import { CandidatesListComponent } from './candidates-list/candidates-list.component';
import { HiringTeamComponent } from './hiring-team/hiring-team.component';
import { VacancyDetailsComponent } from './vacancy-details.component';
import { VacancyFormComponent } from './vacancy-form/vacancy-form.component';

@NgModule({
  declarations: [
    CandidatesListComponent,
    HiringTeamComponent,
    VacancyDetailsComponent,
    VacancyFormComponent,
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDatepickerModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatSelectModule,
    MatTabsModule,
    TranslatePipe,
    SharedModule,
    CandidateCardComponent,
    RichTextComponent,
    UiSearchComponent,
    PersonCardComponent,
    VacancyDetailsRoutingModule,
  ],
})
export class VacancyDetailsModule {}
