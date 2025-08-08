import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SharedModule } from 'src/app/shared/shared.module';
import { OrderMessageRoutingModule } from './order-message-routing.module';
import { OrderMessageComponent } from './order-message.component';


@NgModule({
  declarations: [
    OrderMessageComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    OrderMessageRoutingModule,
  ],
  exports:[]
})
export class OrderMessageModule { }
