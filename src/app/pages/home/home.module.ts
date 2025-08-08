import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SharedModule } from 'src/app/shared/shared.module';
import { HomeComponent } from './home.component';
import { HomeRoutingModule } from './home-routing.module';
import { NewArrivalsComponent } from './new-arrivals/new-arrivals.component';
import { HotItemsComponent } from './hot-items/hot-items.component';
import { ItemClassCarouselComponent } from './item-class-carousel/item-class-carousel.component';
import { HomeAdvertisementComponent } from './home-advertisement/home-advertisement.component';
import { OwnBrandsComponent } from './own-brands/own-brands.component';
import { MoreFromComponent } from './more-from/more-from.component';
import { PopularItemsComponent } from './popular-items/popular-items.component';
import { MoreStoreComponent } from './more-store/more-store.component';


@NgModule({
  declarations: [
    HomeComponent,
    ItemClassCarouselComponent,
    HomeAdvertisementComponent,
    NewArrivalsComponent,
    HotItemsComponent,
    OwnBrandsComponent,
    MoreFromComponent,
    PopularItemsComponent,
    MoreStoreComponent,
  ],
  imports: [
    CommonModule,
    SharedModule,
    HomeRoutingModule,
  ],
  exports:[]
})
export class HomeModule { }
