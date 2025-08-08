import { Component, OnInit, ViewEncapsulation, EventEmitter, Input } from '@angular/core';
import { SystemUser, Customer } from 'src/app/shared/models';
import { Router } from '@angular/router';
import { CustomerService } from 'src/app/services';
import { CommonData } from 'src/app/services/CommonData.service';
import { BasePageComponent } from 'src/app/shared/base.page.component';
import { config } from 'rxjs';
import { Helper } from 'src/app/shared/utility/helper';

@Component({
  selector: 'change-email',
  templateUrl: './change-email.component.html',
  styleUrls: ['./change-email.component.scss'],
   encapsulation: ViewEncapsulation.None
})
export class ChangeEmailComponent extends BasePageComponent implements OnInit {
   customer: Customer;

   constructor(protected customerService: CustomerService, protected router: Router) { 
      super();
   }
   async ngOnInit() { 
      this.customer = await this.customerService.getByProfile(CommonData.getCurrentToken());
      CommonData.setCurrentCustomer(this.customer);
   }

   async changeEmail() {
      let response: any = await this.customerService.updateEmail({
        CustomerEmail1: this.customer.CustomerEmail1,
      });
      if (response && response.status.code == 0) {
        CommonData.setCurrentCustomer(this.customer);
        this.messageService.add({
          key: "apptst2",
          severity: "success",
          summary: "Email Changed Successfully!",
          detail: "",
        });
        setTimeout(() => {
         this.router.navigateByUrl('/profile')
        },1000)
      } else {
        this.messageService.add({
          key: "apptst2",
          severity: "error",
          summary: "Error!",
          detail: "Email can not be changed.",
        });
      }
    }
   
}

