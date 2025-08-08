import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SharedModule } from 'src/app/shared/shared.module';
import { FavouriteListRoutingModule } from './favourite-list-routing.module';
import { FavouriteListComponent } from './favourite-list.component';
import { CartModule } from '../cart/cart.module';
import { MyShopingListComponent } from './my-shoping-list-detail/my-shopping-list-detail.component';


@NgModule({
  declarations: [
    FavouriteListComponent,
    MyShopingListComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    FavouriteListRoutingModule,
  ],
  exports:[]
})
export class FavouriteListModule { }
