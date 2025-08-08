import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SharedModule } from 'src/app/shared/shared.module';
import { HereToHelpRoutingModule } from './here-to-help-routing.module';
import { HereToHelpComponent } from './here-to-help.component';
import { HelpContactUsComponent } from './contact-us/contact-us.component';


@NgModule({
  declarations: [
    HereToHelpComponent,
    HelpContactUsComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    HereToHelpRoutingModule,
  ],
  exports:[]
})
export class HereToHelpModule { }
