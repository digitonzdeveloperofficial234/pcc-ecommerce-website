import { Component, OnInit, ViewEncapsulation, EventEmitter, Input } from '@angular/core';
import { SystemUser, Customer } from 'src/app/shared/models';
import { Router, NavigationExtras } from '@angular/router';
import { CustomerService, CartService } from 'src/app/services';
import { CommonData } from 'src/app/services/CommonData.service';
import { BasePageComponent } from 'src/app/shared/base.page.component';
import { NavbarService } from '../nav-bar/nav-bar.service';
import { SelectItem } from 'primeng/api';

@Component({
  selector: 'account',
  templateUrl: './account.component.html',
  styleUrls: ['./account.component.scss'],
   encapsulation: ViewEncapsulation.None
})
export class AccountComponent extends BasePageComponent implements OnInit {
   text = "something";
   customer: Customer;

   OldPassword: string;
   NewPassword: string;

   isEditEmail = false;
   isEditNumber = false;

   isEditProfileForm = false;

   displayPasswordForm = false;

   items: SelectItem[] = [{value:'M', label: 'Male'},{value:'F', label: 'Female'}]

   displayPhoneForm = false;

   constructor(protected customerService: CustomerService, 
      public navbarService: NavbarService,
      public cartService: CartService,
      protected router: Router) { 
      super();
   }
   ngOnInit() { 
      this.customer = CommonData.getCurrentCustomer();
      if(!this.customer){
         this.router.navigate(["/login"]);
         return;
       }
 
      this.customer.CustomerDOB = new Date(this.customer.CustomerDOB);
   }

   async udpatePassword(data: any) {

      let response: any = await this.customerService.updatePassword(data);
      console.log(response);
      if (
        response &&
        response.status.code == 0
      ) {
         this.NewPassword = null;
         this.OldPassword = null;
         this.displayPasswordForm = false;
         this.messageService.add({ key: 'apptst2', severity: 'success', summary: 'Password Changed Successfully!', detail: '' });

      } else {
         this.messageService.add({ key: 'apptst2', severity: 'error', summary: 'Error!', detail: 'Password can not be changed. Kindly enter the correct old password' });
      }
    }

   async changeEmail() {
       console.log(this.customer.CustomerEmail1);
       let response: any = await this.customerService.updateEmail({CustomerEmail1: this.customer.CustomerEmail1});
       console.log(response);
       if (
         response &&
         response.status.code == 0
       ) {
          this.messageService.add({ key: 'apptst2', severity: 'success', summary: 'Email Changed Successfully!', detail: '' });
 
       } else {
          this.messageService.add({ key: 'apptst2', severity: 'error', summary: 'Error!', detail: 'Email can not be changed.' });
       }
    }

    changeNumber() {
      console.log(this.customer.CustomerPhone1);
   }
   
   async updateProfile() {
      let response = await this.customerService.updateProfile(this.customer);
      console.log(response);
      if(response) {
         this.messageService.add({ key: 'apptst2', severity: 'success', summary: 'Profile Changed Successfully!', detail: '' });

      } else {
         this.messageService.add({ key: 'apptst2', severity: 'error', summary: 'Error!', detail: 'Profile can not be changed.' });
      }
   }

   cancel(){
      this.router.navigateByUrl("/home");
   }

   changeRoute(url: string) {
      this.router.navigate([url]);
   }

   changeToFavourite(url:string, type: string ) {
      this.router.navigate([url, {type: type}]);
   }

   
  logout() {
   this.navbarService.setLoginOptionStatus(false);
   CommonData.removeCurrentToken();
   CommonData.removeCurrentCustomer();
   CommonData.removeCurrentUser();
   CommonData.removeCurrentCart();
   CommonData.clearSessionStorage();
   CommonData.clearLocalStorage();
   this.cartService.resetCart();
   this.router.navigateByUrl("/home");
 }

}

