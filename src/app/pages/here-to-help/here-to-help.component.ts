import { Component, OnInit, ViewEncapsulation, EventEmitter, Input } from '@angular/core';
import { SystemUser } from 'src/app/shared/models';
import { Router } from '@angular/router';
import { CustomerService } from 'src/app/services';
import { CommonData } from 'src/app/services/CommonData.service';
import { BasePageComponent } from 'src/app/shared/base.page.component';

@Component({
  selector: 'here-to-help',
  templateUrl: './here-to-help.component.html',
  styleUrls: ['./here-to-help.component.scss'],
   encapsulation: ViewEncapsulation.None
})
export class HereToHelpComponent extends BasePageComponent implements OnInit {
   constructor() {
      super();
    }
   ngOnInit() { }

  
}
