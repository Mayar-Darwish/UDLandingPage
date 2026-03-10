import { Component, HostListener } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { CardComponent } from '../card/card.component';
import { NgFor } from '@angular/common';
import { NgOptimizedImage } from '@angular/common';
import { faAngleRight, faAngleLeft } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@Component({
  selector: 'app-service-details',
  imports: [TranslatePipe , FontAwesomeModule , CardComponent, NgFor, NgOptimizedImage ],
  templateUrl: './service-details.component.html',
  styleUrl: './service-details.component.scss'
})
export class ServiceDetailsComponent {
   isMobile = false;
  faAngleRight = faAngleRight;
  faAngleLeft = faAngleLeft;

  projects = [
    // {name: "projects.paterea" , image: "/assets/images/test3.webp" , id: 1},
    {name: "projects.paterea" , image: "/assets/images/test3 (1).webp" , mobImg: "/assets/images/test3(2).webp", id: 1},
    {name: "projects.baddlha" , image: "/assets/images/baddlha (1).webp" , mobImg: "/assets/images/baddlha(2).webp", id:3},
    // {name: "projects.baddlha" , image: "/assets/images/baddlha.webp" , mobImg: "", id:3},
    // {name: "projects.codency" , image: "/assets/images/codencymob.webp", mobImg: "", id: 56},
    {name: "projects.codency" , image: "/assets/images/codencymob (1).webp", mobImg: "/assets/images/codencyMob2.webp", id: 56},
    // {name: "projects.myClinic" , image: "/assets/images/clinic.webp", mobImg: "", id: 58},
    {name: "projects.myClinic" , image: "/assets/images/clinic(1).webp", mobImg: "/assets/images/clinicMob(2).webp", id: 58},
    // {name: "projects.wataniya" , image: "/assets/images/wataniya.webp", mobImg: "", id: 4},
    {name: "projects.wataniya" , image: "/assets/images/wataniya (1).webp", mobImg: "/assets/images/wataniya(2).webp", id: 4},
    // {name: "projects.binladin" , image: "/assets/images/binladin.webp" , mobImg: "", id: 6},
    {name: "projects.binladin" , image: "/assets/images/binladin (1).webp" , mobImg: "/assets/images/binladin(2).webp", id: 6},
    

  ];

  openWebsite(id: any) {
    // if(typeof(id) === "string") {
    //     window.location.href = `https://www.udtech-sa.com/${id}`;
    // }else{

      window.location.href = `https://www.udtech-sa.com/${id}`;
   
  }



ngOnInit() {
  this.checkScreen();
}

@HostListener('window:resize')
onResize() {
  this.checkScreen();
}

checkScreen() {
  this.isMobile = window.innerWidth <= 565;
}

}
