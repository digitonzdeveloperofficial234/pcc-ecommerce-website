import { Component, OnInit, ViewEncapsulation, EventEmitter, Input } from '@angular/core';
import { SystemUser, Customer } from 'src/app/shared/models';
import { Router } from '@angular/router';
import { CustomerService } from 'src/app/services';
import { CommonData } from 'src/app/services/CommonData.service';
import { BasePageComponent } from 'src/app/shared/base.page.component';
//import { SelectItem } from 'primeng/api';
import { config } from 'rxjs';
import { Helper } from 'src/app/shared/utility/helper';
import { SelectItem } from 'primeng/api';

@Component({
  selector: 'profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss'],
   encapsulation: ViewEncapsulation.None
})
export class ProfileComponent extends BasePageComponent implements OnInit {
   text = "something";
   customer: Customer;

   isEditProfileForm = false;
   displayEmailForm = false;
   displayPasswordForm = false;
   displayPhoneForm = false;

   items: SelectItem[] = [{value:'M', label: 'Male'},{value:'F', label: 'Female'}]
   date: Date = new Date();

   constructor(protected customerService: CustomerService, protected router: Router) { 
      super();
   }
   async ngOnInit() { 
      // this.customer = CommonData.getCurrentCustomer();
      this.customer = await this.customerService.getByProfile(CommonData.getCurrentToken());
      CommonData.setCurrentCustomer(this.customer);
      const day = this.customer.CustomerDOB.getDate();
      const month = this.customer.CustomerDOB.getMonth()+1;
      const year = this.customer.CustomerDOB.getFullYear();
      this.customer["CustomerDOBText"] = `${day}-${month}-${year}`;
   }
   
   async updateProfile() {
      this.customer.CustomerDOB = new Date (this.customer['CustomerDOBText']);
      let response = await this.customerService.updateProfile(this.customer);
      if(response) {
         CommonData.setCurrentCustomer(this.customer);
         this.messageService.add({ key: 'apptst2', severity: 'success', summary: 'Profile Changed Successfully!', detail: '' });
         this.isEditProfileForm = false;
      } else {
         this.messageService.add({ key: 'apptst2', severity: 'error', summary: 'Error!', detail: 'Profile can not be changed.' });
      }
   }

   cancel(){
      // this.router.navigateByUrl("/home");
      this.isEditProfileForm = false;
   }
   getCustomerEmail(){
      if(!this.customer.CustomerEmail1){
         return "None";
      }

      let emailAtIndex = this.customer.CustomerEmail1.indexOf("@");

      let email = this.customer.CustomerEmail1.substring(0,2)+"*****";
      if(emailAtIndex){
         // Valid Email Address
         //email = email + "@.." + this.customer.CustomerEmail1.substring(emailAtIndex+4);
         email = email + this.customer.CustomerEmail1.substring(emailAtIndex);
      }

      return email;      

   }

   getCustomerPhone(){
      if(!this.customer.CustomerPhone1){
         return "None";
      }

      if(!this.customer.CustomerPhone1.length || this.customer.CustomerPhone1.length < 6 ){
         return "***";
      }

      let phone = "*****"+this.customer.CustomerPhone1.substring(this.customer.CustomerPhone1.length-2);

      return phone;

   }

   changeProfile(route: string) {
      this.router.navigateByUrl(route)
   }


   
}

