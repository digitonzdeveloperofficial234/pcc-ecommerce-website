import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { HereToHelpComponent } from './here-to-help.component';
import { HelpContactUsComponent } from './contact-us/contact-us.component';


const routes: Routes = [
  {
    path: '',
    component: HereToHelpComponent,
    children: [
      {
        path: 'contact-us',
        component: HelpContactUsComponent
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HereToHelpRoutingModule { }
