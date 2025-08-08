import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SharedModule } from 'src/app/shared/shared.module';
import { CareerRoutingModule } from './career-routing.module';
import { CareerComponent } from './career.component';


@NgModule({
  declarations: [
    CareerComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    CareerRoutingModule,
  ],
  exports:[]
})
export class CareerModule { 

  filterItems(){
    
  }
}
