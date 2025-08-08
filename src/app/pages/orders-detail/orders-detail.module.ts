import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SharedModule } from 'src/app/shared/shared.module';
import { OrderDetailRoutingModule } from './orders-detail-routing.module';
import { OrderDetailComponent } from './orders-detail.component';


@NgModule({
  declarations: [
    OrderDetailComponent,
  ],
  imports: [
    CommonModule,
    SharedModule,
    OrderDetailRoutingModule,
  ],
  exports: []
})
export class OrderDetailModule { }
