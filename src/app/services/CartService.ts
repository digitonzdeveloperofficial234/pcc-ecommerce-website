import { map, catchError } from "rxjs/operators";
import { BaseDataService } from "./base.service";
import { Injectable } from "@angular/core";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { environment } from "../../environments/environment";
import { throwError as observableThrowError, Observable, Subject } from "rxjs";
import { Response } from "../shared/utility/response";
import { Cart } from "../shared/models/Cart";
import { CommonData } from "./CommonData.service";
import { Customer, Order, CartDetail, Item } from "../shared/models";
import { NavbarService } from "../pages/nav-bar/nav-bar.service";
import { CartDetailService } from './CartDetailService';
import { MessageService } from 'primeng/api';

@Injectable({ providedIn: "root" })
export class CartService extends BaseDataService {
  // cart = new Subject<Cart>();
  cart: Cart;
  cartDetailList: CartDetail[] = [];

  serverPath = environment.serverAPIURL;
  token = "";

  constructor(http: HttpClient, private navbarService: NavbarService, private cartDetailService: CartDetailService
    , private messageService: MessageService) {
    super(http, "Cart", environment.serverAPIURL + "/api/Cart");
    this.cart = new Cart();
  }

  async addToCart(item: any) {
    let data = { ItemId: item.ItemId };
    if (item.CartDetailQTY) {
      data["CartDetailQTY"] = item.CartDetailQTY;
    }else{
      data["CartDetailQTY"] = 1;
    }
    return await this.http
      .post(environment.serverAPIURL + "/api/cart/setItemQTY", data, {
        withCredentials: true
      })
      .pipe(
        map(res => {
          let response = new Response(res);
          if (response && response.result && response.result.length > 0) {
            const cartItem = this.createInstance(response.result[0]);
            this.setCart(cartItem);

            CommonData.setCurrentCart(this.getCart());
            // const totalCartItems =  this.cart.Detail.length;
            // this.navbarService.setCartItemsTotal(totalCartItems);

            // this.cart = response.result[0];
            // const cartItem = response.result[0];
            // this.cart.next(cartItem);
            //this.cartList = [];
            //this.cartList = response.result[0]['Detail'];
            return this.createInstance(response.result[0]);
          } else {
            return null;
          }
        })
      )
      .toPromise();
  }

  async getCustomerCart(customer: Customer) {
    let data = customer; // CartId: 1
    return await this.http
      .post(environment.serverAPIURL + "/api/cart/getcustomercart", data, {
        withCredentials: true
      })
      .pipe(
        map(res => {
          let response = new Response(res);
          if (response && response.result && response.result.length > 0) {
            const cartItem = this.createInstance(response.result[0]);
            this.setCart(cartItem);
          } else {
            return null;
          }
        })
      )
      .toPromise();
  }

  async checkoutCart(cart: Cart) {
    let data = {Cart:cart}; // CartId: 1
    return await this.http
      .post(environment.serverAPIURL + "/api/cart/checkout", data, {
        withCredentials: true
      })
      .pipe(
        map(res => {
          let response = new Response(res);
          if (response && response.result && response.result.length > 0) {
            this.cart = response.result[0];
            this.setCart(this.cart);
            CommonData.setCurrentCart(this.cart);
            // const totalCartItems =
            //   (this.cart && this.cart.Detail && this.cart.Detail.length) || 0;
            // this.navbarService.setCartItemsTotal(totalCartItems);
            return new Order(response.result[0]);
          } else {
            return null;
          }
        })
      )
      .toPromise();
  }

  // async checkoutCart(cart: Cart) {
  //   let data = cart; // CartId: 1
  //   return await this.http
  //     .post(environment.serverAPIURL + "/api/cart/checkoutComplete", data, {
  //       withCredentials: true
  //     })
  //     .pipe(
  //       map(res => {
  //         let response = new Response(res);
  //         if (response && response.result && response.result.length > 0) {
  //           this.cart = response.result[0];
  //           this.setCart(this.cart);
  //           CommonData.setCurrentCart(this.cart);
  //           // const totalCartItems =
  //           //   (this.cart && this.cart.Detail && this.cart.Detail.length) || 0;
  //           // this.navbarService.setCartItemsTotal(totalCartItems);
  //           return new Order(response.result[0]);
  //         } else {
  //           return null;
  //         }
  //       })
  //     )
  //     .toPromise();
  // }


  async UdateLineItemQty(item: any) {
    // let data = {
    //   CartDetailId: item.CartDetailId,
    //   CartDetailQTY: item.CartDetailQTY
    // };

    console.log(item);
    let data = { ItemId: item.CartDetailItemId };
    if (item.CartDetailQTY) {
      data["CartDetailQTY"] = item.CartDetailQTY;
    }

    //
    //.post(environment.serverAPIURL + "/api/cart/updateLineItemQTY", data, {
    return await this.http
      .post(environment.serverAPIURL + "/api/cart/setItemQTY", data, {
        withCredentials: true
      })
      .pipe(
        map(res => {
          let response = new Response(res);
          if (response && response.result && response.result.length > 0) {
              const cart = response.result[0];
              this.setCart(cart);
              CommonData.setCurrentCart(cart);
            //   const totalCartItems = cart.Detail.length;
            //   this.navbarService.setCartItemsTotal(totalCartItems);
              // this.cart = response.result[0];
              // const cartItem = response.result[0];
              // this.cart.next(cartItem);
              //this.cartList = [];
              //this.cartList = response.result[0]['Detail'];
            return this.createInstance(response.result[0]);
          } else {
            return null;
          }
        })
      )
      .toPromise();
  }

  async removeCartDetailItem(cartDetailItem: CartDetail) {
    return await this.UdateLineItemQty({ 
      CartDetailItemId: cartDetailItem.CartDetailItemId,
      CartDetailQTY: 0
      });
    // const response = await this.cartDetailService.delete(cartDetailItem);
    // if (response.length > 0) {
    //   this.cartDetailList = this.cartDetailList.filter(item => cartDetailItem.CartDetailId !== item.CartDetailId);
    //   this.navbarService.setCartItemsTotal(this.cartDetailList.length);
    // }
  }


  
  async updateCartTotal(data) {

    return await this.http
      .post(environment.serverAPIURL + "/api/cart/updateCartTotal", data, {
        withCredentials: true
      })
      .pipe(
        map(res => {
          let response = new Response(res);
          if (response && response.result && response.result.length > 0) {
              const cart = response.result[0];
              this.setCart(cart);
              CommonData.setCurrentCart(cart);
            return this.createInstance(response.result[0]);
          } else {
            return null;
          }
        })
      )
      .toPromise();
  }


  getCart() {
    return this.cart;
  }

  setCart(cart: Cart) {
    this.cart = cart;
    this.setCartDetailList();
    this.setImageUrl();
  }

  setCartDetailList() {
    this.cartDetailList = this.cart.Detail;
  }

  getCartDetailList() {
    return this.cartDetailList;
  }

  getCartDetailItemsTotal() {
    return this.cartDetailList && this.cartDetailList.length || null;
  }

  setImageUrl() {
    this.token = CommonData.getCurrentToken();
    if(this.cartDetailList && this.cartDetailList.length > 0) {
      this.cartDetailList.map(cartDetail => {
         if (cartDetail.Item) {
           cartDetail["newImageUrl"] =
             cartDetail.Item.ItemImages && cartDetail.Item.ItemImages.length > 0
               ? this.serverPath +
                 cartDetail.Item.ItemImages[0].ItemImageFileName +
                 "?token=" +
                 this.token
               : "assets/images/item-default.jpeg";
           return cartDetail;
         }
       });
    }
  }

  // cart extra functionality

  decrementQty(cartDetail: CartDetail) {
    if(cartDetail && cartDetail.CartDetailQTY && cartDetail.CartDetailQTY > 1) {
      cartDetail.CartDetailQTY = cartDetail.CartDetailQTY - 1;
      this.updateCustomerCart(cartDetail);
    } else {
      this.removeCartDetailItem(cartDetail);
    }
  }

  incrementQty(cartDetail: CartDetail) {
    if(cartDetail && cartDetail.CartDetailQTY) {
      cartDetail.CartDetailQTY = cartDetail.CartDetailQTY + 1;
      this.updateCustomerCart(cartDetail);
    }
  }

  async updateCustomerCart(cartDetailItem: CartDetail) {
    const data = await this.UdateLineItemQty(cartDetailItem);
    if (!data) {
      this.messageService.add({ key: 'cart', severity: 'error', summary: 'Error', detail: 'Error in updating cart!.' });
    }
  }

  incrementLineItemDetailQty(item: Item) {
    let cartDetailItem = this.cartDetailList.find(x => x.CartDetailItemId == item.ItemId);
    if(cartDetailItem) {
      this.incrementQty(cartDetailItem);
    }
  }

  decrementLineItemDetailQty(item: Item) {
    let cartDetailItem = this.cartDetailList.find(x => x.CartDetailItemId == item.ItemId);
    if(cartDetailItem) {
      this.decrementQty(cartDetailItem);
    }
  }

  getLineItemQty(item: Item) {
    let cartDetailItem = this.cartDetailList.find(x => x.CartDetailItemId == item.ItemId);
    if(cartDetailItem){
      return cartDetailItem.CartDetailQTY || 0;
    }
  }

  getTotalAmount() {
    return this.cart.CartCostTotal;
  }

  getNetAmount() {
    return this.cart.CartNetAmountTotal;
    // let grandTotal = 0;
    // if (
    //   this.cartDetailList &&
    //   this.cartDetailList.length > 0
    // ) {
    //   this.cartDetailList.forEach((Item) => {
    //     const subTotal = Item.CartDetailUnitCost * Item.CartDetailQTY;
    //     grandTotal = grandTotal + subTotal;
    //   });
    // }
    // return grandTotal;
  }


  getCartShippingTotal() {
    return this.cart.CartShippingTotal;
  }

  
  getCartShippingMessage() {
    return this.cart.CartShippingMessage;
  }

  resetCart() {
    this.cart = new Cart();
    this.cartDetailList = [];
  }

}
