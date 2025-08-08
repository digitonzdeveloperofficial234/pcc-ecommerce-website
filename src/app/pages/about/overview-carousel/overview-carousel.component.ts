import { Component, OnInit, ViewEncapsulation, EventEmitter, Input } from '@angular/core';
import { BasePageComponent } from 'src/app/shared/base.page.component';

@Component({
  selector: 'overview-carousel',
  templateUrl: './overview-carousel.component.html',
  styleUrls:['./overview-carousel.component.scss'] ,
   encapsulation: ViewEncapsulation.None
})
export class OverviewCarouselComponent extends BasePageComponent implements OnInit {
   constructor() { 
     super();
   }

  ngOnInit() {
    
  }
  
}
