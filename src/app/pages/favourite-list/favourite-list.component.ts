import { Component, OnInit, ViewEncapsulation, EventEmitter, Input } from '@angular/core';
import { SystemUser, Customer, Item, CartDetail, CustomerFavourite } from 'src/app/shared/models';
import { Router, ActivatedRoute } from '@angular/router';
import { CustomerService, CartService, CartDetailService, CustomerFavouriteService } from 'src/app/services';
import { CommonData } from 'src/app/services/CommonData.service';
import { BasePageComponent } from 'src/app/shared/base.page.component';
import { NavbarService } from '../nav-bar/nav-bar.service';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'favourite-list',
  templateUrl: './favourite-list.component.html',
  styleUrls: ['./favourite-list.component.scss'],
   encapsulation: ViewEncapsulation.None
})
export class FavouriteListComponent extends BasePageComponent implements OnInit {
   customer: Customer;
   isFavouriteList = true;
   isUsualList = false;
   isShopList = false;
   isCart = false;
   myFavList: CustomerFavourite[] = [];


   qty = 0;

   constructor(private router: Router,
    private activatedRoute: ActivatedRoute,
    public cartService: CartService,
    private navbarService: NavbarService,
    private cartDetailService: CartDetailService,
    private customerFavouriteService: CustomerFavouriteService) {
      super();
    }
   ngOnInit() {
      this.customer = CommonData.getCurrentCustomer();
      //console.log(this.customer);
      if(!this.customer){
        this.router.navigate(["/login"]);
        return;
      }
      //this.myFavList = CommonData.getCurrentFavItemList();
      this.getFavouriteItemsLists();

      //console.log(this.activatedRoute);
      this.activatedRoute.params.subscribe( data => {
        if (data && data.type){
          this.toggle(data.type);
        }
      });
      
    }

    async getFavouriteItemsLists() {
      this.myFavList = await this.customerFavouriteService.getCustomerFavourites();
      if(this.myFavList){
        this.setImageUrl(this.myFavList);
      }
    }

    toggle (type: "fav" | "usual" | "shopList" | "cart") {
       if (type == "fav") {
         this.isFavouriteList = true;
         this.isUsualList = false;
         this.isShopList = false;
         this.isCart = false;
       } else if(type == "usual") {
         this.isFavouriteList = false;
         this.isUsualList = true;
         this.isShopList = false;
         this.isCart = false;
        } else if(type == "shopList") {
         this.isFavouriteList = false;
         this.isUsualList = false;
         this.isCart = false;
         this.isShopList = true;
       } else if(type == "cart") {
        this.isFavouriteList = false;
        this.isUsualList = false;
        this.isShopList = false;
        this.isCart = true;
      }
    }
    
    goToStore() {
      this.router.navigateByUrl("/shop");
    }

    async removeItem(customerFavourite: CustomerFavourite) {
      let index = this.myFavList.findIndex(x => x.CustomerFavouriteId == customerFavourite.CustomerFavouriteId);
      let deleteResult = await this.customerFavouriteService.delete(this.myFavList[index]);
      this.myFavList.splice(index,1);
      //CommonData.setCurrentFavItemList(this.myFavList);

    }


    serverPath = environment.serverAPIURL;
    token = CommonData.getCurrentToken();
    setImageUrl(favList:CustomerFavourite[]) {
      favList.forEach(fav => {
        fav.Item["newImageUrl"] =
        fav.Item.ItemImages && fav.Item.ItemImages.length > 0
            ? this.serverPath +
            fav.Item.ItemImages[0].ItemImageFileName +
              "?token=" +
              this.token
            : "assets/images/item-default.jpeg";
        //return item;
      });
    }
  




    checkout() {
      this.router.navigate(['/checkout']);
  }

  async removeCartDetailItem(cartDetailItem: CartDetail) {
    cartDetailItem.CartDetailQTY = 0;
    const response = await this.cartService.UdateLineItemQty(cartDetailItem);
    if (response.length > 0) {
      //this.cartService.cartDetailList = this.cartService.cartDetailList.filter(item => cartDetailItem.CartDetailId !== item.CartDetailId);
      //this.navbarService.setCartItemsTotal(this.cartService.cartDetailList.length);
      this.messageService.add({ key: 'apptst', severity: 'success', summary: 'Deleted', detail: 'Item removed from cart.' });
    } else {
      this.messageService.add({ key: 'apptst', severity: 'error', summary: 'Error', detail: 'Something went wrong kindle contact technical support.' });

    }
  }

  // async removeCartDetailItem(cartDetailItem: CartDetail) {
  //   const response = await this.cartDetailService.delete(cartDetailItem);
  //   if (response.length > 0) {
  //     this.cartService.cartDetailList = this.cartService.cartDetailList.filter(item => cartDetailItem.CartDetailId !== item.CartDetailId);
  //     this.navbarService.setCartItemsTotal(this.cartService.cartDetailList.length);
  //     this.messageService.add({ key: 'apptst', severity: 'success', summary: 'Deleted', detail: 'Item removed from cart.' });
  //   } else {
  //     this.messageService.add({ key: 'apptst', severity: 'error', summary: 'Error', detail: 'Something went wrong kindle contact technical support.' });

  //   }
  // }

  // getTotalAmount() {
  //   let grandTotal = 0;
  //   if (this.cartService.cartDetailList && this.cartService.cartDetailList.length > 0) {
  //     this.cartService.cartDetailList.forEach(Item => {
  //       const subTotal = Item.CartDetailUnitCost * Item.CartDetailQTY;
  //       grandTotal = grandTotal + subTotal;
  //     });
  //   }
  //   this.grandTotal = grandTotal;
  //   return grandTotal;  
  // }
  getTotalAmount() {
    return this.cartService.cart.CartCostTotal;
  }

  getShippingCost() {
    return this.cartService.cart.CartShippingTotal;
  }


  getTotal() {
    return this.cartService.cart.CartNetAmountTotal;
  }


  async updateCustomerCart(cartDetailItem: CartDetail) {
    const data = await this.cartService.UdateLineItemQty(cartDetailItem);
    if (data) {
      this.messageService.add({ key: 'apptst', severity: 'success', summary: 'Saved', detail: 'Cart is updated!.' });
    } else {
      this.messageService.add({ key: 'apptst', severity: 'error', summary: 'Error', detail: 'Error in updating cart!.' });
    }
  }



  
  async addToCart($event: Item) {
    let customer = CommonData.getCurrentCustomer();
    if (customer) {
      if ($event) {
        const data = await this.cartService.addToCart($event);
        if (data) {
          const countCart = data && data.Detail ? data.Detail.length : 0;
          // this.onCartCountChange.emit(countCart);
          // this.messageService.add({ key: 'apptst', severity: 'success', summary: 'Saved', detail: 'Item added to cart.' });
        } else {
          // this.messageService.add({ key: 'apptst', severity: 'error', summary: 'Error', detail: 'Error not added to cart.' });
        }
      } else {
        // this.messageService.add({ key: 'apptst', severity: 'error', summary: 'Error', detail: 'Error can not find item id.' });
      }
    }
  }

  isItemInCart(item: Item) {
    return this.cartService.cartDetailList.find(
      x => x.CartDetailItemId == item.ItemId
    );
  }

  //isIncludeShippingCost = false;
  //shippingCost = 0;
  //grandTotal = 0
  // checkShippingCost() {
  //   this.shippingCost = CommonData.getShippingCost(this.cartService.getCart());
  //   if (this.shippingCost != 0 ) {
  //     this.isIncludeShippingCost = true;
  //   } else {
  //     this.isIncludeShippingCost = false;
  //   }

  //   return this.isIncludeShippingCost ? 'Your order is less than 3,000, shipping charges 200 will be applied.' : '';
  // }

  // getTotal() {
  //   return this.grandTotal + this.shippingCost;
  // }


}
