import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { NgOptimizedImage } from '@angular/common';

import { FaIconLibrary, FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faEnvelope, faPhoneVolume, faLocationDot } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-footer',
  imports: [TranslatePipe, NgOptimizedImage , FontAwesomeModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
openWebsite(section: string) {
    window.location.href = `https://www.udtech-sa.com/${section}`;
  }
   constructor(library: FaIconLibrary) {
    library.addIcons(faEnvelope, faPhoneVolume, faLocationDot);
  }
}
