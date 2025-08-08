import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SharedModule } from 'src/app/shared/shared.module';
import { CartRoutingModule } from './cart-routing.module';
import { CartComponent } from './cart.component';
import { MobileCartrComponent } from './mobile-cart/mobile-cart.component';


@NgModule({
  declarations: [
    CartComponent,
    MobileCartrComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    CartRoutingModule,
  ],
  exports: []
})
export class CartModule { }
