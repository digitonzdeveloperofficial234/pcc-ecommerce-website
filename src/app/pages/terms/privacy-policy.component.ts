import { Component, OnInit, ViewEncapsulation, EventEmitter, Input } from '@angular/core';
import { SystemUser } from 'src/app/shared/models';
import { Router } from '@angular/router';
import { CustomerService } from 'src/app/services';
import { CommonData } from 'src/app/services/CommonData.service';
import { BasePageComponent } from 'src/app/shared/base.page.component';

@Component({
  selector: 'privacy-policy',
  templateUrl: './privacy-policy.component.html',
  styleUrls: ['./privacy-policy.component.scss'],
   encapsulation: ViewEncapsulation.None
})
export class PrivacyPolicyComponent extends BasePageComponent implements OnInit {
   constructor() {
      super();
    }
   ngOnInit() { }

  
}
