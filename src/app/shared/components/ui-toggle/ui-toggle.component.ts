import { Component } from '@angular/core';
import { LanguageService } from 'src/app/service/language.service';

@Component({
  selector: 'app-ui-toggle',
  template: `
    <button
      type="button"
      class="btn"
      [attr.aria-label]="isUkrainian ? 'Switch to English' : 'Українською'"
      (click)="languageService.changeLanguage(isUkrainian ? 0 : 1)"
    >
      <mat-icon aria-hidden="true">language</mat-icon>
      {{ isUkrainian ? 'EN' : 'УКР' }}
    </button>
  `,
  standalone: false,
})
export class UiToggleComponent {
  constructor(protected languageService: LanguageService) {}

  get isUkrainian(): boolean {
    return this.languageService.currentLang === 'ua';
  }
}
