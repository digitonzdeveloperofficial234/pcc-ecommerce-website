import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SharedModule } from 'src/app/shared/shared.module';
import { ChangeProfileRoutingModule } from './change-profile-routing.module';
import { ChangeProfileComponent } from './change-profile.component';


@NgModule({
  declarations: [
    ChangeProfileComponent,
  ],
  imports: [
    CommonModule,
    SharedModule,
    ChangeProfileRoutingModule,
  ],
  exports:[]
})
export class ChangeProfileModule { }
