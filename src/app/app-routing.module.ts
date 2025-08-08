import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

const routes: Routes = [
 
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  { path: 'home', 
    loadChildren: () => import('./pages/home/home.module').then(m => m.HomeModule) 
  },
  { path: 'shop',
    loadChildren: () => import('./pages/shop-pcg/shop.module').then(m => m.ShopModule)
  },
  /*{ path: 'shop/item-class',
    loadChildren: () => import('./pages/shop/shop.module').then(m => m.ShopModule)
  },
  { path: 'shop/my-item-list',
    loadChildren: () => import('./pages/shop/shop.module').then(m => m.ShopModule)
  },*/
  { path: 'shop/item-class',
    loadChildren: () => import('./pages/shop-pcg/shop.module').then(m => m.ShopModule)
  },
  { path: 'shop/my-item-list',
    loadChildren: () => import('./pages/shop-pcg/shop.module').then(m => m.ShopModule)
  },
  { path: 'about-us',
    loadChildren: () => import('./pages/about/about.module').then(m => m.AboutModule)
  },
  { path: 'about',
    loadChildren: () => import('./pages/about-us/about-us.module').then(m => m.AboutUsModule)
  },
  { path: 'contact',
    loadChildren: () => import('./pages/contact/contact.module').then(m => m.ContactModule)
  },
  { path: 'contact/:id',
    loadChildren: () => import('./pages/contact/contact.module').then(m => m.ContactModule)
  },
  { path: 'terms',
    loadChildren: () => import('./pages/terms/terms.module').then(m => m.TermsModule)
  },
  { path: 'product-detail/:id', 
    loadChildren: () => import('./pages/product-detail/product-detail.module').then(m => m.ProductDetailModule) 
  },
  { path: 'login', 
    loadChildren: () => import('./pages/login/login.module').then(m => m.LoginModule) 
  },
  { path: 'orders', 
    loadChildren: () => import('./pages/orders/orders.module').then(m => m.OrdersModule) 
  },
  { path: 'orders-detail/:id', 
    loadChildren: () => import('./pages/orders-detail/orders-detail.module').then(m => m.OrderDetailModule) 
  },
  { path: 'reviews', 
    loadChildren: () => import('./pages/reviews/reviews.module').then(m => m.ReviewModule) 
  },
  { path: 'signup', 
    loadChildren: () => import('./pages/signup/signup.module').then(m => m.SignupModule) 
  },
  { path: 'verify-phone', 
    loadChildren: () => import('./pages/verify-phone/verify-phone.module').then(m => m.VerifyPhoneModule) 
  },
  { path: 'account', 
    loadChildren: () => import('./pages/account/account.module').then(m => m.AccountModule) 
  },
  { path: 'profile', 
    loadChildren: () => import('./pages/profile/profile.module').then(m => m.ProfileModule) 
  },
  { path: 'change-profile', 
    loadChildren: () => import('./pages/change-profile/change-profile.module').then(m => m.ChangeProfileModule) 
  },
  { path: 'change-email', 
    loadChildren: () => import('./pages/change-email/change-email.module').then(m => m.ChangeEmailModule) 
  },
  { path: 'change-password', 
    loadChildren: () => import('./pages/change-password/change-password.module').then(m => m.ChangePasswordModule) 
  },
  { path: 'change-phone', 
    loadChildren: () => import('./pages/change-phone/change-phone.module').then(m => m.ChangePhoneModule) 
  },
  { path: 'cart',
    loadChildren: () => import('./pages/cart/cart.module').then(m => m.CartModule)
  },
  { path: 'checkout',
    loadChildren: () => import('./pages/checkout/checkout.module').then(m => m.CheckoutModule)
  },
  { path: 'checkout-sl',
    loadChildren: () => import('./pages/checkout-sl/checkout-sl.module').then(m => m.CheckoutSLModule)
  },
  { path: 'order-message',
    loadChildren: () => import('./pages/order-message/order-message.module').then(m => m.OrderMessageModule)
  },
  { path: 'my-list',
    loadChildren: () => import('./pages/my-list/my-list.module').then(m => m.MyListModule)
  },
  { path: 'favourite-list',
    loadChildren: () => import('./pages/favourite-list/favourite-list.module').then(m => m.FavouriteListModule)
  },
  { path: 'here-to-help',
    loadChildren: () => import('./pages/here-to-help/here-to-help.module').then(m => m.HereToHelpModule)
  },
  { path: 'career',
    loadChildren: () => import('./pages/career/career.module').then(m => m.CareerModule)
  },
  { path: 'vendor',
    loadChildren: () => import('./pages/vendor/vendor.module').then(m => m.VendorModule)
  }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes)
  ],
  exports: [RouterModule],
  providers: []
})
export class AppRoutingModule { }