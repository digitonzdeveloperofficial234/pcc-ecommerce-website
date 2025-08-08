import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SharedModule } from 'src/app/shared/shared.module';
import { ChangeEmailRoutingModule } from './change-email-routing.module';
import { ChangeEmailComponent } from './change-email.component';


@NgModule({
  declarations: [
    ChangeEmailComponent,
  ],
  imports: [
    CommonModule,
    SharedModule,
    ChangeEmailRoutingModule,
  ],
  exports:[]
})
export class ChangeEmailModule { }
