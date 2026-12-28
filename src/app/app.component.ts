import { Component } from '@angular/core';
import { LanguageService } from './service/language.service';

@Component({
  selector: 'app-root',
  template: '<router-outlet></router-outlet><app-ui-loader></app-ui-loader>',
  standalone: false,
})
export class AppComponent {
  constructor(language: LanguageService) {
    language.init();
  }
}
