import { Component , CUSTOM_ELEMENTS_SCHEMA} from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { BackgroundColorDirective } from '../../directives/background-color.directive';
import { NgFor, NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-reviews',
  imports: [TranslatePipe, BackgroundColorDirective, NgFor, NgOptimizedImage],
  templateUrl: './reviews.component.html',
  styleUrl: './reviews.component.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA ]
})
export class ReviewsComponent {

  reviews = [
    {
      name: "reviews.1.name",
      title: "reviews.1.title",
      description: "reviews.1.description",
      image: "/assets/images/revv.png"
    },
    {
      name: "reviews.2.name",
      title: "reviews.2.title",
      description: "reviews.2.description",
      image: "/assets/images/rev.png"
    },
    {
      name: "reviews.3.name",
      title: "reviews.3.title",
      description: "reviews.3.description",
      image: "/assets/images/rev-bit.png"
    }, {
      name: "reviews.4.name",
      title: "reviews.4.title",
      description: "reviews.4.description",
      image: "/assets/images/revAmaar.png"
    },
    {
      name: "reviews.5.name",
      title: "reviews.5.title",
      description: "reviews.5.description",
      image: "/assets/images/revlogexa.png"
    },
    {
      name: "reviews.6.name",
      title: "reviews.6.title",
      description: "reviews.6.description",
      image: "/assets/images/rev.png"
    },
    {
      name: "reviews.7.name",
      title: "reviews.7.title",
      description: "reviews.7.description",
      image: "/assets/images/revPeterea.png"
    },
    {
      name: "reviews.8.name",
      title: "reviews.8.title",
      description: "reviews.8.description",
      image: "/assets/images/revhub.png"
    }
  ]

  trackByIndex(index: number) {
  return index;
}

breakpoints = {
  0: { slidesPerView: 1 },
  640: { slidesPerView: 2 },
  1024: { slidesPerView: 2.4 }
};

}
