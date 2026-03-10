import { inject, Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { LangChangeEvent, TranslateService } from '@ngx-translate/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {

  private translate = inject(TranslateService);
  // private currentLangSubject = new BehaviorSubject('en');
  private currentLangSubject = new BehaviorSubject<string>('ar');
  currentLang$ = this.currentLangSubject.asObservable();

  // constructor( private router: Router) {
  //   // this.initializeLanguage();
  //   this.translate.onLangChange.subscribe((event: LangChangeEvent) => {
  //     const lang = event.lang;
  //     this.currentLangSubject.next(lang);
  //   });
  // }

  constructor(private router: Router) {

  const urlLang = this.router.url.split('/')[1];
  const savedLang = localStorage.getItem('language');

  const lang = urlLang || savedLang || 'ar'; // your default

  this.setLanguage(lang);

  this.translate.onLangChange.subscribe((event: LangChangeEvent) => {
    this.currentLangSubject.next(event.lang);
  });
}

  /**
   * Set language and load translation file only if not already loaded
   * This ensures each language file is downloaded only once and on-demand
   */
  setLanguage(lang: string): void {
    this.translate.use(lang);

    localStorage.setItem('language', lang);
    
    // update global <html> attributes
    const dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('dir', dir);
    document.documentElement.setAttribute('lang', lang);
  }

  /**
   * Switch language with lazy loading
   * Only loads the translation file for the new language
   */
  switchLanguage(lang: string) {
    const currentUrl = this.router.url.split('/').slice(2).join('/');
    // Load new language before navigation
    this.setLanguage(lang);
    this.router.navigate([`/${lang}/${currentUrl}`]);
  }

}
