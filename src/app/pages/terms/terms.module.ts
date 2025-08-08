import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SharedModule } from 'src/app/shared/shared.module';
import { TermsRoutingModule } from './terms-routing.module';
import { TermsComponent } from './terms.component';
import { PrivacyPolicyComponent } from './privacy-policy.component';
import { ReturnExchangeComponent } from './return-exchange.component';


@NgModule({
  declarations: [
    TermsComponent,
    ReturnExchangeComponent,
    PrivacyPolicyComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    TermsRoutingModule,
  ],
  exports:[]
})
export class TermsModule { }
