import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

const LANGUAGES = ['en', 'ua'] as const;
const STORAGE_KEY = 'langId';

@Injectable({
  providedIn: 'root',
})
export class LanguageService {
  currentLang: (typeof LANGUAGES)[number] = 'en';

  constructor(private translateService: TranslateService) {}

  /** Applies the language chosen earlier. */
  init() {
    this.translateService.addLangs([...LANGUAGES]);
    this.changeLanguage(Number(localStorage.getItem(STORAGE_KEY)) ? 1 : 0);
  }

  changeLanguage(index: 0 | 1) {
    this.currentLang = LANGUAGES[index];
    localStorage.setItem(STORAGE_KEY, String(index));
    // The page language is announced with its ISO code
    document.documentElement.lang = index ? 'uk' : 'en';
    this.translateService.use(this.currentLang);
  }
}
