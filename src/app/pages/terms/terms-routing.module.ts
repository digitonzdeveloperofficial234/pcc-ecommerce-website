import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { TermsComponent } from './terms.component';
import { ReturnExchangeComponent } from './return-exchange.component';
import { PrivacyPolicyComponent } from './privacy-policy.component';


const routes: Routes = [
  {
    path: 'toc',
    component: TermsComponent
  },
  {
    path: 'return-exchange',
    component: ReturnExchangeComponent
  },
  {
    path: 'privacy-policy',
    component: PrivacyPolicyComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TermsRoutingModule { }
