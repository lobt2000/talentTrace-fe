import { Component, EventEmitter, Input, Output } from '@angular/core';
import { TeamEditor } from 'src/app/shared/utils/team-editor';

@Component({
  selector: 'app-hiring-team',
  templateUrl: './hiring-team.component.html',
  standalone: false,
})
export class HiringTeamComponent extends TeamEditor {
  @Input() hiringTeam: Array<any> = [];
  @Input() managers: Array<any> = [];
  @Output() changeHiringTeam: EventEmitter<Array<any>> = new EventEmitter();

  protected get team() {
    return this.hiringTeam;
  }

  protected saveTeam(team: any[]) {
    this.changeHiringTeam.emit(team);
  }
}
