import { Component, OnInit, ViewEncapsulation, EventEmitter, Input } from '@angular/core';
import { SystemUser, Customer, Order } from 'src/app/shared/models';
import { Router, ActivatedRoute } from '@angular/router';
import { CustomerService } from 'src/app/services';
import { CommonData, OrderTypeIds } from 'src/app/services/CommonData.service';
import { BasePageComponent } from 'src/app/shared/base.page.component';

@Component({
  selector: 'complain-suggestion',
  templateUrl: './complain-suggestion.component.html',
  styleUrls: ['./complain-suggestion.component.scss'],
   encapsulation: ViewEncapsulation.None
})
export class ComplainSuggestionComponent extends BasePageComponent implements OnInit {
   constructor() {
      super();
    }
   ngOnInit() {}
  
}
