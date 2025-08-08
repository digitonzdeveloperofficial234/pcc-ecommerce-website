import { NgModule, Injector } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MDBBootstrapModule } from 'angular-bootstrap-md';
import { InfiniteScrollModule } from 'ngx-infinite-scroll';

import { NavBarComponent } from '../pages/nav-bar/nav-bar.component';
import { StProductsCarouselComponent } from './st-controls/products-carousel/products-carousel.component';
import { NgPrimeModule } from './primeng/primeng.module';
import { MustMatchDirective } from './utility/must-match.directive';
import { FooterComponent } from '../pages/footer/footer.component';
import { FilterColorComponent } from './st-controls/filters/color-filter/filter-color.component';
import { FilterCheckboxComponent } from './st-controls/filters/filter-checkbox/filter-checkbox.component';
import { FilterSliderComponent } from './st-controls/filters/filter-slider/filter-slider.component';
import { SortFilterComponent } from './st-controls/filters/sort-filter/sort-filter.component';
import { ItemClassListComponent } from './st-controls/item-class-list/item-class-list.component';
import { PaginatorComponent } from './st-controls/paginator/paginator.component';
import { StProductsCarouselV1Component } from './st-controls/products-carousel-v1/products-carousel-v1.component';
import { ItemClassCarouselV1Component } from './st-controls/item-class-carousel-v1/item-class-carousel-v1.component';
import { ItemClassPanelV1Component } from './st-controls/item-class-panel-v1/item-class-panel-v1.component';
import { StSimpleTableComponent } from './st-controls/st-simple-table/st-simple-table.component';
import { StSimpleTableV1Component } from './st-controls/st-simple-table-v1/st-simple-table-v1.component';
import { CartListComponent } from './st-controls/cart-list/cart-list.component';
import { FItemProductCodeNameComponent } from './f-item-product-code-name/f-item-product-code-name.component';
import { LoginCoreComponent } from './login-core/login-core.component';
import { FItemCodeNameComponent } from './f-item-code-name/f-item-code-name.component';
import { ItemClassListSearchComponent } from './st-controls/item-class-list-search/item-class-list-search.component';
import { PasswordChangeComponent } from './password-change/password-change.component';
import { Navbar3Component } from './navbar3/navbar3.component';
import { StProductsCarouselV2Component } from './st-controls/products-carousel-v2/products-carousel-v2.component';
import { MegaNavbarComponent } from '../pages/mega-navbar/mega-navbar.component';
import { Navbar4Component } from './navbar4/navbar4.component';
import { HomeCarouselComponent } from './home-carousel/home-carousel.component';
import { Navbar2Component } from './navbar2/navbar2.component';
import { GreetingComponent } from './greeting/greeting.component';
import { ItemClassListDropdownComponent } from './st-controls/item-class-list-dropdown/item-class-list-dropdown.component';
import { CategoryMenuComponent } from './category-menu/category-menu.component';
import { CategoryMenuSearchComponent } from './category-menu-search/category-menu-search.component';
import { SafePipe } from './utility/safe-pipe';
import { StTextFieldComponent } from './st-controls/text-field/text-field.component';
import { StSelectFieldComponent } from './st-controls/select-field/select-field.component';
import { ChangePhoneComponent } from './change-phone/change-phone.component';
import { ChangeEmailComponent } from './change-email/change-email.component';
import { ChangePasswordComponent } from './change-password/change-password.component';
import { SidebarDirective } from './directives/sidebar.directive';
import { MobileNavbarComponent } from './mobile-navbar/mobile-navbar.component';
import { ShoppingItemComponent } from './shopping-item/shopping-item.component';
import { StPasswordFieldComponent } from './st-controls/password-field/password-field.component';
import { ForgetPasswordComponent } from './forgot-password/forget-password.component';
import { StProductsVScrollV1Component } from './st-controls/products-scroll-v1/products-vscroll-v1.component';




@NgModule({
  declarations: [
    NavBarComponent,
    StProductsCarouselV1Component,
    StProductsCarouselComponent,
    StProductsVScrollV1Component,    
    FooterComponent,
    FilterColorComponent,
    FilterCheckboxComponent,
    FilterSliderComponent,
    SortFilterComponent,
    ItemClassListComponent,
    ItemClassListDropdownComponent,
    PaginatorComponent,
    ItemClassCarouselV1Component,
    ItemClassPanelV1Component,
    StSimpleTableComponent,
    StSimpleTableV1Component,
    CartListComponent,
    FItemProductCodeNameComponent,
    LoginCoreComponent,
    FItemCodeNameComponent,
    ItemClassListSearchComponent,
    PasswordChangeComponent,
    Navbar3Component,
    StProductsCarouselV2Component,
    MegaNavbarComponent,
    Navbar4Component,
    Navbar2Component,
    HomeCarouselComponent,
    GreetingComponent,
    StTextFieldComponent,
    StSelectFieldComponent,

    CategoryMenuComponent,
    CategoryMenuSearchComponent,
    ChangePhoneComponent,
    ChangeEmailComponent,
    ChangePasswordComponent,
    MobileNavbarComponent,
    ShoppingItemComponent,
    StPasswordFieldComponent,
    ForgetPasswordComponent,
    // Directives
    MustMatchDirective,
    SidebarDirective,

    // pipes
    SafePipe,
  ],
  imports: [
    CommonModule,
    FormsModule,
    NgPrimeModule,
    MDBBootstrapModule.forRoot(),
    InfiniteScrollModule,
    // NgxSpinnerModule

  ], 
  exports:[
    MDBBootstrapModule,
    NgPrimeModule,
    InfiniteScrollModule,
    
    NavBarComponent,
    StProductsCarouselComponent,
    StProductsVScrollV1Component,    
    StProductsCarouselV1Component,
    FooterComponent,
    FilterColorComponent,
    FilterCheckboxComponent,
    FilterSliderComponent,
    SortFilterComponent,
    ItemClassListComponent,
    ItemClassListDropdownComponent,
    PaginatorComponent,
    ItemClassCarouselV1Component,
    ItemClassPanelV1Component,
    StSimpleTableComponent,
    StSimpleTableV1Component,
    CartListComponent,
    FItemProductCodeNameComponent,
    LoginCoreComponent,
    FItemCodeNameComponent, 
    ItemClassListSearchComponent,
    PasswordChangeComponent,
    Navbar2Component,
    Navbar3Component,
    StProductsCarouselV2Component,
    MegaNavbarComponent,
    Navbar4Component,
    HomeCarouselComponent,
    GreetingComponent,
    CategoryMenuComponent,
    CategoryMenuSearchComponent,
    StTextFieldComponent,
    StSelectFieldComponent,
    ChangePhoneComponent,
    ChangeEmailComponent,
    ChangePasswordComponent,
    MobileNavbarComponent,
    ShoppingItemComponent,
    StPasswordFieldComponent,

    // Directives
     MustMatchDirective,
     SidebarDirective,
     // pipes
    SafePipe,

  ],
})
export class SharedModule {}
