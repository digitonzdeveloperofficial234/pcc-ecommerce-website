import { Component, OnInit, ViewEncapsulation, EventEmitter, Input } from '@angular/core';
import { SystemUser, Customer } from 'src/app/shared/models';
import { Router } from '@angular/router';
import { CustomerService } from 'src/app/services';
import { CommonData } from 'src/app/services/CommonData.service';
import { BasePageComponent } from 'src/app/shared/base.page.component';
import { config } from 'rxjs';
import { Helper } from 'src/app/shared/utility/helper';

@Component({
  selector: 'change-phone',
  templateUrl: './change-phone.component.html',
  styleUrls: ['./change-phone.component.scss'],
   encapsulation: ViewEncapsulation.None
})
export class ChangePhoneComponent extends BasePageComponent implements OnInit {
   customer: Customer;

   constructor(protected customerService: CustomerService, protected router: Router) { 
      super();
   }
   async ngOnInit() { 
      this.customer = await this.customerService.getByProfile(CommonData.getCurrentToken());
      CommonData.setCurrentCustomer(this.customer);
   }

   async changePhone() {
    let response: any = await this.customerService.updatePhone({
      CustomerPhone1: this.customer.CustomerPhone1,
    });
    console.log(response);
    if (response && response.status.code == 0) {
      CommonData.setCurrentCustomer(this.customer);
      this.messageService.add({
        key: "apptst2",
        severity: "success",
        summary: "Phone Changed Successfully!",
        detail: "",
      });
      setTimeout(() => {
        this.router.navigateByUrl('/account')
       },1000)
    } else {
      this.messageService.add({
        key: "apptst2",
        severity: "error",
        summary: "Error!",
        detail: "Phone can not be changed.",
      });
    }
  }
   
}

