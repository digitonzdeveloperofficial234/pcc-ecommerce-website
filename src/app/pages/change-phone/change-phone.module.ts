import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SharedModule } from 'src/app/shared/shared.module';
import { ChangePhoneRoutingModule } from './change-phone-routing.module';
import { ChangePhoneComponent } from './change-phone.component';


@NgModule({
  declarations: [
    ChangePhoneComponent,
  ],
  imports: [
    CommonModule,
    SharedModule,
    ChangePhoneRoutingModule,
  ],
  exports:[]
})
export class ChangePhoneModule { }
