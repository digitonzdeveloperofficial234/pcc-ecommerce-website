import { Component, OnInit, ViewEncapsulation, EventEmitter, Input } from '@angular/core';
import { SystemUser } from 'src/app/shared/models';
import { Router, ActivatedRoute } from '@angular/router';
import { CustomerService } from 'src/app/services';
import { CommonData } from 'src/app/services/CommonData.service';
import { MessageService } from 'primeng/api';
import { AppInjector } from 'src/app/app.module';
import { BasePageComponent } from 'src/app/shared/base.page.component';

@Component({
   selector: 'signup',
   templateUrl: './signup.component.html',
   styleUrls: ['./signup.component.scss'],
   encapsulation: ViewEncapsulation.None
})
export class SignupComponent extends BasePageComponent implements OnInit {
   systemUser: SystemUser;
   CustomerName: string;
   CustomerFirstName: string;
   CustomerLastName: string;
   Email: string;
   Password: string;
   ConfirmPassword: string;
   CustomerPhone1: string;

   messageService: MessageService;
   //phoneNoToRegsiter: string;
   tokenPhoneVerification:string;

   constructor(private router: Router,private activatedRoute: ActivatedRoute, 
      protected customerService: CustomerService) {
      super();
   }

   async ngOnInit() {
      this.systemUser = new SystemUser();
      this.tokenPhoneVerification = this.customerService.tokenPhoneVerification;
      this.CustomerPhone1 = this.customerService.phoneNoToRegister;
      if(!this.tokenPhoneVerification || !this.CustomerPhone1){
         this.router.navigateByUrl('/verify-phone');
      }
      // console.log(this.router);
      // const navigation = this.router.getCurrentNavigation();
      // console.log(navigation);
      // //const state = navigation.extras.state as {data: string};
      // //console.log(state);

      // this.activatedRoute.params.subscribe(x=>console.log(x));
      // this.activatedRoute.queryParams.subscribe(x=>console.log("333",x));
      // this.activatedRoute.snapshot.queryParams.subscribe(x=>console.log("444",x))
   }

   async signUP(form: any) {
      let isEmailValid = CommonData.isValidEmail(this.Email);
      if(!isEmailValid){
         this.messageService.add({ key: 'apptst', severity: 'error', summary: "Email Address", detail: 'Invalid Email Address' });
         return;
      }

      if(!this.tokenPhoneVerification || !this.CustomerPhone1){
         this.router.navigateByUrl('/verify-phone');
      }
      form.TokenPhoneVerification = this.tokenPhoneVerification;
      form.CustomerPhone1 = this.CustomerPhone1;
      console.log(form);
      let response: any = await this.customerService.signup(form);
      console.log(response);
      if (response && response.status.code == 0 && response.result && response.result.length) {

         this.messageService.add({ key: 'apptst', severity: 'success', summary: 'Sign Up Successful!', detail: 'You have successfully signed up.' });
         this.router.navigateByUrl('/login');
      } else {
         this.messageService.add({ key: 'apptst', severity: 'error', summary: response.status.message, detail: 'Signed up failed.' });
      }
   }


}
