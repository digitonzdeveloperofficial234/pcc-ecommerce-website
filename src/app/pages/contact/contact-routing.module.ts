import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ContactComponent } from './contact.component';
import { StoreLocatorComponent } from './store-locator/store-locator.component';


const routes: Routes = [
  {
    path: '',
    component: ContactComponent
  },
  {
    path: 'store-locator',
    component: StoreLocatorComponent
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ContactRoutingModule { }
