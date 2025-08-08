import { Component, OnInit, ViewEncapsulation, EventEmitter, Input } from '@angular/core';
import { SystemUser } from 'src/app/shared/models';
import { Router } from '@angular/router';
import { CustomerService } from 'src/app/services';
import { CommonData } from 'src/app/services/CommonData.service';
import { BasePageComponent } from 'src/app/shared/base.page.component';

@Component({
  selector: 'about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss'],
   encapsulation: ViewEncapsulation.None
})
export class AboutComponent extends BasePageComponent implements OnInit {
   bgcolor="#fff"
   constructor() { 
      super();
   }
   ngOnInit() { }

  
}
