import { Directive, ElementRef, HostListener, Input, OnChanges, SimpleChanges } from '@angular/core';

@Directive({
  selector: '[appHighLight]',
})
export class HighLight implements OnChanges{
  @Input() ColorFromElement:string='red';
  @Input('appHighLight') highlightColor:string='red';
   
  constructor(private ele:ElementRef) {
   }
  ngOnChanges() {
     this. ele.nativeElement.style.backgroundColor = this.highlightColor;

  }
  @HostListener('mouseover') over(){
    this.ele.nativeElement.style.backgroundColor=this.ColorFromElement
  }
  @HostListener('mouseout') out(){
    this.ele.nativeElement.style.backgroundColor = this.highlightColor;
  }

}
