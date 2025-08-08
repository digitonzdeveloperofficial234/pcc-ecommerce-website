import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ChangePhoneComponent } from './change-phone.component';


const routes: Routes = [
  {
    path: '',
    component: ChangePhoneComponent,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ChangePhoneRoutingModule { }
