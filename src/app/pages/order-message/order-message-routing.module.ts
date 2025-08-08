import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { OrderMessageComponent } from './order-message.component';


const routes: Routes = [
  {
    path: '',
    component: OrderMessageComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OrderMessageRoutingModule { }
