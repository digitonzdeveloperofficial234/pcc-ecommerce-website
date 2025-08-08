import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { CheckoutSLComponent } from './checkout-sl.component';


const routes: Routes = [
  {
    path: '',
    component: CheckoutSLComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CheckoutSLRoutingModule { }
