import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SharedModule } from 'src/app/shared/shared.module';
import { VerifyPhoneRoutingModule } from './verify-phone-routing.module';
import { VerifyPhoneComponent } from './verify-phone.component';


@NgModule({
  declarations: [
    VerifyPhoneComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    VerifyPhoneRoutingModule,
  ],
  exports:[]
})
export class VerifyPhoneModule { }
