import { Component, OnInit, ViewEncapsulation, EventEmitter, Input } from '@angular/core';
import { BasePageComponent } from 'src/app/shared/base.page.component';

@Component({
  selector: 'help-contact-us',
  templateUrl: './contact-us.component.html',
  styleUrls: ['./contact-us.component.scss'],
   encapsulation: ViewEncapsulation.None
})
export class HelpContactUsComponent extends BasePageComponent implements OnInit {
   constructor() {
      super();
    }
   ngOnInit() { }

  
}
