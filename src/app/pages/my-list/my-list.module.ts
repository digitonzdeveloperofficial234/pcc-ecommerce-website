import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SharedModule } from 'src/app/shared/shared.module';
import { MyListRoutingModule } from './my-list-routing.module';
import { MyListComponent } from './my-list.component';


@NgModule({
  declarations: [
    MyListComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    MyListRoutingModule,
  ],
  exports:[]
})
export class MyListModule { }
