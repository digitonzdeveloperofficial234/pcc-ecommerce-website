import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SharedModule } from 'src/app/shared/shared.module';
import { OrdersRoutingModule } from './orders-routing.module';
import { OrdersComponent } from './orders.component';
import { OrdersTableComponent } from './orders-table/orders-table.component';


@NgModule({
  declarations: [
    OrdersComponent,
    OrdersTableComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    OrdersRoutingModule,
  ],
  exports:[]
})
export class OrdersModule { }
