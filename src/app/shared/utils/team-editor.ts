import { Directive, inject } from '@angular/core';
import { filter } from 'rxjs';
import { DialogService } from 'src/app/service/dialog.service';
import { IPersonChange } from 'src/app/layout/manager/vacancy-dashboard/shared/models/person-change.interface';
import { PersonPickerComponent } from '../components/person-picker/person-picker.component';

/** Adds, replaces and removes the managers of a team. */
@Directive()
export abstract class TeamEditor {
  protected dialogs = inject(DialogService);

  abstract managers: any[];
  protected abstract get team(): any[];
  protected abstract saveTeam(team: any[]): void;

  onTriggerEvent({ type, member }: Partial<IPersonChange>) {
    const others = this.team.filter(({ id }) => id !== member.id);
    if (type === 'CHANGE')
      this.pickManager(`Replace ${member.name}`).subscribe((manager) =>
        this.saveTeam([...others, manager]),
      );
    else if (type === 'DELETE')
      this.dialogs
        .confirm(`Remove ${member.name} from the team?`)
        .subscribe(() => this.saveTeam(others));
  }

  onAddMember() {
    this.pickManager('Add a manager').subscribe((manager) =>
      this.saveTeam([...this.team, manager]),
    );
  }

  private pickManager(title: string) {
    return this.dialogs
      .open(
        PersonPickerComponent,
        {
          title,
          people: this.managers,
          members: this.team,
          itemTitle: 'team',
        },
        'large',
      )
      .afterClosed()
      .pipe(filter(Boolean));
  }
}
