import { NgModule } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { TranslatePipe } from '@ngx-translate/core';
import { SharedModule } from 'src/app/shared/shared.module';
import { CandidateCardComponent } from 'src/app/shared/components/candidate-card/candidate-card.component';
import { UiSearchComponent } from 'src/app/shared/components/ui/ui-search/ui-search.component';
import { CandidatesRoutes } from './candidates.routing';
import { CandidatesComponent } from './candidates.component';

@NgModule({
  declarations: [CandidatesComponent],
  imports: [
    MatIconModule,
    TranslatePipe,
    SharedModule,
    CandidateCardComponent,
    UiSearchComponent,
    CandidatesRoutes,
  ],
})
export class CandidatesModule {}
