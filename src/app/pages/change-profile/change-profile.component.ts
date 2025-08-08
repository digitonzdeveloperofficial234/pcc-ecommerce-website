import { Component, OnInit, ViewEncapsulation, EventEmitter, Input } from '@angular/core';
import { SystemUser, Customer } from 'src/app/shared/models';
import { Router } from '@angular/router';
import { CustomerService } from 'src/app/services';
import { CommonData } from 'src/app/services/CommonData.service';
import { BasePageComponent } from 'src/app/shared/base.page.component';
//import { SelectItem } from 'primeng/api';
import { config } from 'rxjs';
import { Helper } from 'src/app/shared/utility/helper';

@Component({
  selector: 'change-profile',
  templateUrl: './change-profile.component.html',
  styleUrls: ['./change-profile.component.scss'],
   encapsulation: ViewEncapsulation.None
})
export class ChangeProfileComponent extends BasePageComponent implements OnInit {
   customer: Customer;

   constructor(protected customerService: CustomerService, protected router: Router) { 
      super();
   }
   async ngOnInit() { 
      this.customer = await this.customerService.getByProfile(CommonData.getCurrentToken());
      CommonData.setCurrentCustomer(this.customer);
   }
   
   async updateProfile() {
      let response = await this.customerService.updateProfile(this.customer);
      if(response) {
         CommonData.setCurrentCustomer(this.customer);
         this.messageService.add({ key: 'apptst2', severity: 'success', summary: 'Profile Changed Successfully!', detail: '' });
         setTimeout(() => {
            this.router.navigateByUrl('/profile')
           },1000)
      } else {
         this.messageService.add({ key: 'apptst2', severity: 'error', summary: 'Error!', detail: 'Profile can not be changed.' });
      }
   }
   
}

