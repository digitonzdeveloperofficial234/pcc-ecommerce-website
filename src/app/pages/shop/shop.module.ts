import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SharedModule } from 'src/app/shared/shared.module';
import { ShopRoutingModule } from './shop-routing.module';
import { ShopComponent } from './shop.component';
import { ToolsSectionComponent } from './tools-section/tools-section.component';
import { ProductsComponent } from './products/products.component';


@NgModule({
  declarations: [
    ShopComponent,
    ToolsSectionComponent,
    ProductsComponent,
  ],
  imports: [
    CommonModule,
    SharedModule,
    ShopRoutingModule,
  ],
  exports: []
})
export class ShopModule { }
