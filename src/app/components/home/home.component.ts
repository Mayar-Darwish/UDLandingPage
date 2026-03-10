import { Component } from '@angular/core';
import { ServiceDetailsComponent } from "../service-details/service-details.component";
import { ReviewsComponent } from "../reviews/reviews.component";
import { ServicesComponent } from "../services/services.component";

@Component({
  selector: 'app-home',
  imports: [ServiceDetailsComponent, ReviewsComponent, ServicesComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

}
