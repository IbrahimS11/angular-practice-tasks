import { Directive, ElementRef, HostListener, Input, OnChanges, SimpleChanges } from '@angular/core';

@Directive({
  selector: '[appBorder]',
})
export class Border implements  OnChanges{

  @Input() BorderColor:string='red';
  @Input('appBorder') BorderHighlightColor:string='yellow';
  constructor(private ele:ElementRef) { 
  }
  ngOnChanges() {
        this.ele.nativeElement.style.border='2px solid '+this.BorderHighlightColor;

  }
  @HostListener('mouseover') over()
  {
    this.ele.nativeElement.style.border='2px solid '+this.BorderColor;
  }

  @HostListener('mouseout') out(){
    this.ele.nativeElement.style.border='2px solid '+this.BorderHighlightColor;
  }

}
