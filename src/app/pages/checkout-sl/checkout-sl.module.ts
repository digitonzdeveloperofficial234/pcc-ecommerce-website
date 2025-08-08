import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SharedModule } from 'src/app/shared/shared.module';
import { CheckoutSLRoutingModule } from './checkout-sl-routing.module';
import { CheckoutSLComponent } from './checkout-sl.component';


@NgModule({
  declarations: [
    CheckoutSLComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    CheckoutSLRoutingModule,
  ],
  exports:[]
})
export class CheckoutSLModule { }
