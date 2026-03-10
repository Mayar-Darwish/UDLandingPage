import { Component, inject } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { NavbarComponent } from "./components/navbar/navbar.component";
import { FooterComponent } from "./components/footer/footer.component";
import { IconsComponent } from "./components/icons/icons.component";
import { LanguageService } from './services/language.service';
import { filter } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent, FooterComponent, IconsComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'UDTech';

  private router = inject(Router);
  private languageService = inject(LanguageService);

  ngOnInit() {
    // SET LANGUAGE ON FIRST LOAD (lazy load only the current language)
    const initialLang = this.router.url.split('/')[1] || 'ar';
    this.languageService.setLanguage(initialLang);

    // UPDATE LANGUAGE ON NAVIGATION (lazy load the switched language)
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        const lang = this.router.url.split('/')[1] || 'ar';
        // Only load if not already loaded (prevents redundant downloads)
        this.languageService.setLanguage(lang);
      });
  }
}
