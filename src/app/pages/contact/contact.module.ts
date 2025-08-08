import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SharedModule } from 'src/app/shared/shared.module';
import { ContactRoutingModule } from './contact-routing.module';
import { ContactComponent } from './contact.component';
import { StoreLocatorComponent } from './store-locator/store-locator.component';


@NgModule({
  declarations: [
    ContactComponent,
    StoreLocatorComponent,
  ],
  imports: [
    CommonModule,
    SharedModule,
    ContactRoutingModule,
  ],
  exports:[]
})
export class ContactModule { }
