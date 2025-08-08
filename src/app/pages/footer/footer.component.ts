import { Component, OnInit, ViewEncapsulation, EventEmitter, Input } from '@angular/core';
import { BasePageComponent } from '../../shared/base.page.component';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'st-footer',
  templateUrl: './footer.component.html',
  styleUrls:['./footer.component.scss'] ,
   encapsulation: ViewEncapsulation.None
})
export class FooterComponent extends BasePageComponent implements OnInit {
  isColOne = false;
  isColTwo = false;
  isColThree = false;
  isColFour = false;
  
  constructor() { 
     super();
   }

  ngOnInit() {
    
  }

  
  getVer(){
    return "Ver: " + environment.ver;
  }

}
