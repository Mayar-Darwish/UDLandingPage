import { Directive, ElementRef, Input, OnInit } from '@angular/core';

@Directive({
  selector: '[appBackgroundColor]',
  standalone: true
})
export class BackgroundColorDirective implements OnInit {
  @Input('appBackgroundColor') bgColor! : any; 
   colors:string[]=[
  '#FCEEA5',
  '#A5FCBD',
  '#B1A5FC',
  '#FCA5BA',
  '#FCEEA5',
  '#A5FCBD',
  '#B1A5FC',
  '#A5D7FC',
  '#FCA5BA',
]

  constructor( private ele : ElementRef) { }

  ngOnInit(): void {
      // this.ele.nativeElement.style.backgroundColor =  this.colors[this.bgColor];
       const color = this.colors[this.bgColor];
    this.ele.nativeElement.style.backgroundColor = color;
     this.ele.nativeElement.style.setProperty('--bg-color', color);
  }

}
