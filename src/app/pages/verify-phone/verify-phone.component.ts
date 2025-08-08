import { Component, OnInit, ViewEncapsulation, EventEmitter, Input } from '@angular/core';
import { SystemUser } from 'src/app/shared/models';
import { Router } from '@angular/router';
import { CustomerService } from 'src/app/services';
import { CommonData } from 'src/app/services/CommonData.service';
import { MessageService } from 'primeng/api';
import { AppInjector } from 'src/app/app.module';
import { BasePageComponent } from 'src/app/shared/base.page.component';

@Component({
   selector: 'verify-phone',
   templateUrl: './verify-phone.component.html',
   styleUrls: ['./verify-phone.component.scss'],
   encapsulation: ViewEncapsulation.None
})
export class VerifyPhoneComponent extends BasePageComponent implements OnInit {
   systemUser: SystemUser;
   CustomerName: string;
   CustomerFirstName: string;
   CustomerLastName: string;
   Email: string;
   Password: string;
   ConfirmPassword: string;
   CustomerPhone1: string;

   messageService: MessageService;

   constructor(private router: Router, protected customerService: CustomerService) {
      super();
   }

   ngOnInit() {
      this.systemUser = new SystemUser();
   }

   isSMSSent:boolean = false;
   tokenSMS:string;
   phoneNo:string;
   codeSMS:string;
   tokenPhoneVerification:string;

   changeNumber(){
      this.tokenSMS = null;
   }
   

   async verifyPhoneSendSMSIsDisabled(){

   }


   // async btnTest(){
   //    this.router.navigate(['/signup'], {state: {queryParams:{"dsd":"asdfasd"}, tokenPhoneVerification: "eertwertwertwertwert.sdasdfasdf.234234"}});
   // }

   isMobileNumber(customerPhone1) {
      var mob = /^\d{10}$/;
      var mob2 = /^\d{11}$/;
      var mob3= /^\d{12}$/;
      var mob4= /^\d{13}$/;

      if (mob.test(customerPhone1) == false && mob2.test(customerPhone1) == false && mob3.test(customerPhone1) == false  && mob4.test(customerPhone1) == false) {
          //alert("Please enter valid mobile number.");
          //txtMobile.focus();
          return false;
      }
      return true;
  }

   async verifyPhoneSendSMS(form: any) {
      if(!form.CustomerPhone1 || !this.isMobileNumber(form.CustomerPhone1)){
         this.messageService.clear();
         this.messageService.add({ key: 'verify-phone', severity: 'error', summary: "Error", detail: 'Not a valid mobile number.' });
         return;
      }

      this.phoneNo = form.CustomerPhone1;  

      this.isLoading = true;
      this.loadingTarget = "phone";

      try {
         let response: any = await this.customerService.verifyPhoneSendSMS(this.phoneNo);
         this.isLoading = false;
         if (response && response.status.code == 0 && response.result && response.result.length) {
            this.tokenSMS = response.result[0].TokenSMS;
            this.customerService.phoneNoToRegister = this.phoneNo;
            this.messageService.clear();
            this.messageService.add({ key: 'verify-phone', severity: 'success', summary: 'Code Sent', detail: 'A code has been sent to your mobile.' });
         } else {
            this.messageService.clear();
            this.messageService.add({ key: 'verify-phone', severity: 'error', summary: response.status.message, detail: 'Failed to send SMS.' });
            
         }
            
      } catch (error) {
         console.log(error);
         let errorMessage = JSON.stringify(error);
         alert(errorMessage);
         this.isLoading = false;
         this.messageService.clear();
         this.messageService.add({ key: 'verify-phone', severity: 'error', summary: "Error", detail: 'Failed to send SMS.' });
            
      }
      
   }

   

   async verifyPhoneGetToken(form: any) {

      let codeSMS = form.codeSMS;
      let phoneNo = this.customerService.phoneNoToRegister;
      if(!phoneNo || !codeSMS || !this.tokenSMS){
         return;
      }

      
      this.isLoading = true;
      this.loadingTarget = "smscode";

      try {
         let response: any = await this.customerService.verifyPhoneGetToken(phoneNo, codeSMS, this.tokenSMS);
         this.isLoading = false;
         if (response && response.status.code == 0 && response.result && response.result.length) {
            this.tokenPhoneVerification = response.result[0].TokenPhoneVerification;
            this.customerService.tokenPhoneVerification = this.tokenPhoneVerification;
            this.router.navigate(['/signup']);
            //this.messageService.add({ key: 'verify-phone', severity: 'success', summary: 'Code Sent', detail: 'A code has been sent to your mobile.' });
         } else {
            this.messageService.clear();
            this.messageService.add({ key: 'verify-phone', severity: 'error', summary: response.status.message, detail: 'Error' });
         }
            
      } catch (error) {
         console.log(error);
         this.isLoading = false;
         this.messageService.clear();
         this.messageService.add({ key: 'verify-phone', severity: 'error', summary: "Error", detail: 'Error in verifying code.' });
         
      }


   }

   
}
