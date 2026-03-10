import { Component, inject, Renderer2 } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { LanguageService } from '../../services/language.service';
import { Router, RouterLink } from '@angular/router';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-navbar',
  imports: [TranslatePipe, RouterLink, NgOptimizedImage],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
  currentLang: string = 'En';
  private languageService = inject(LanguageService);

  constructor(private render: Renderer2, private router: Router) {
    this.languageService.currentLang$.subscribe(lang => {
      this.currentLang = lang === 'en' ? 'En' : 'ع';
    })
  }

  useLanguage(): void {
    const language = this.currentLang === 'En' ? 'ar' : 'en';

    this.languageService.setLanguage(language);
    this.languageService.switchLanguage(language);
  }
  
  openCompanyProfile(): void {
    window.open('https://drive.google.com/file/d/1MoYUxkix9M1m-QlK0wyUu3A1DCRSFWOS/view', '_blank');
  }
  callUs(): void {
    window.location.href = 'tel:+966599209361';
  }

  closeBtn() {
    const menu = document.getElementById('navbarSupportedContent');
    this.render.addClass(menu, 'collapsing');
    this.render.removeClass(menu, 'show');
    this.render.removeClass(menu, 'collapsing');

  };
  openWebsite(section: string) {
    window.location.href = `https://www.udtech-sa.com/${section}`;
  }
}
