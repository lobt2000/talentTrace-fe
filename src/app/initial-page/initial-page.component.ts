import { Component } from '@angular/core';

@Component({
  selector: 'app-initial-page',
  templateUrl: './initial-page.component.html',
  styleUrls: ['./initial-page.component.scss'],
  standalone: false,
})
export class InitialPageComponent {
  readonly features = [
    {
      icon: 'work_outline',
      title: 'Vacancies',
      text: 'Keep the job details, the hiring team and the candidates of every position in one place.',
    },
    {
      icon: 'record_voice_over',
      title: 'Interviews',
      text: 'Record each interview stage with files, notes and skill scores.',
    },
    {
      icon: 'insights',
      title: 'Performance',
      text: 'Collect technical, English and general feedback for your employees.',
    },
  ];
}
