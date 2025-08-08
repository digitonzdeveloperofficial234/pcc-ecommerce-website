import { Component, OnInit, ViewEncapsulation, EventEmitter, Input } from '@angular/core';
import { SystemUser } from 'src/app/shared/models';
import { Router } from '@angular/router';
import { CustomerService } from 'src/app/services';
import { CommonData } from 'src/app/services/CommonData.service';
import { BasePageComponent } from 'src/app/shared/base.page.component';
import { SelectItem } from 'primeng/api';

@Component({
  selector: 'about-us',
  templateUrl: './about-us.component.html',
  styleUrls: ['./about-us.component.scss'],
   encapsulation: ViewEncapsulation.None
})
export class AboutUsComponent extends BasePageComponent implements OnInit {
   name: string = "";
   options: SelectItem[] = [ {label: "Cashier", value: 1},{label: "Customer Care", value: 2}] 
   constructor() {
      super();
    }
   ngOnInit() { }

  
}
