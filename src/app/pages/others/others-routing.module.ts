import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ComplainSuggestionComponent } from './complaints/complain-suggestion.component';


const routes: Routes = [
  {
    path: 'complain-suggestion',
    component: ComplainSuggestionComponent
  },
  {
    path: '*',
    redirectTo: 'complain-suggestion',
    pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  declarations : [ComplainSuggestionComponent],
  exports: [RouterModule]
})
export class OthersRoutingModule { }
