import { Component, Input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-card',
  imports: [  TranslatePipe, NgOptimizedImage],
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss'
})
export class CardComponent {
 @Input() title:string = "";
  @Input() image:string = "";
  @Input() category:string = "";
  @Input() isPriority = false;
}
