import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SharedModule } from 'src/app/shared/shared.module';
import { VendorRoutingModule } from './vendor-routing.module';
import { VendorComponent } from './vendor.component';


@NgModule({
  declarations: [
    VendorComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    VendorRoutingModule,
  ],
  exports:[]
})
export class VendorModule { }
