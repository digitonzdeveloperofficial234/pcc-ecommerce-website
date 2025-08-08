import {
  Component,
  OnInit,
  ViewEncapsulation,
  EventEmitter,
  Input,
  OnDestroy
} from "@angular/core";
import { SystemUser, Cart, CartDetail, Item } from "src/app/shared/models";
import { Router, NavigationExtras } from "@angular/router";
import { CustomerService, CartService, CartDetailService } from "src/app/services";
import { CommonData } from "src/app/services/CommonData.service";
import { Subscription } from "rxjs";
import { environment } from "src/environments/environment";
import { NavbarService } from "../nav-bar/nav-bar.service";
import { BasePageComponent } from "../../shared/base.page.component";

@Component({
  selector: "cart",
  templateUrl: "./cart.component.html",
  styleUrls: ["./cart.component.scss"],
  encapsulation: ViewEncapsulation.None
})
export class CartComponent extends BasePageComponent implements OnInit {
  qty = 0;

  constructor(
    private router: Router,
    public cartService: CartService,
    private navbarService: NavbarService,
    private cartDetailService: CartDetailService,
  ) {
    super();
  }

  ngOnInit() {
    // this.token = CommonData.getCurrentToken();
    // this.cartDetailList = [];
    
    
    
    // this.cartItem = CommonData.getCurrentCart();
    // if (this.cartItem && this.cartItem.Detail) {
    //    this.cartDetailList = this.cartItem.Detail;
    // }
    // this.getCustomerCart();
  }

  async getCustomerCart() {
    // const customer = CommonData.getCurrentCustomer();
    // this.cartService.cart = await this.cartService.getCustomerCart(customer);
    // this.cartDetailList = this.cartService.cart && this.cartService.cart.Detail ? this.cartService.cart.Detail : [];
    // this.navbarService.setCartItemsTotal(this.cartDetailList.length);
    // this.setImageUrl();
  }

  /*setImageUrl() {
    this.cartDetailList.map(cartDetail => {
      if (cartDetail.Item) {
        cartDetail.newImageUrl =
          cartDetail.Item.ItemImages && cartDetail.Item.ItemImages.length > 0
            ? this.serverPath +
              cartDetail.Item.ItemImages[0].ItemImageFileName +
              "?token=" +
              this.token
            : "assets/images/banner-12.jpg";
        return cartDetail;
      }
    });
  }
  */
  checkout() {
      this.router.navigate(['/checkout']);
  }

  async removeCartDetailItem(cartDetailItem: CartDetail) {
    const response = await this.cartDetailService.delete(cartDetailItem);
    if (response.length > 0) {
      this.cartService.cartDetailList = this.cartService.cartDetailList.filter(item => cartDetailItem.CartDetailId !== item.CartDetailId);
      this.navbarService.setCartItemsTotal(this.cartService.cartDetailList.length);
      this.messageService.add({ key: 'apptst', severity: 'success', summary: 'Deleted', detail: 'Item removed from cart.' });
    } else {
      this.messageService.add({ key: 'apptst', severity: 'error', summary: 'Error', detail: 'Something went wrong kindle contact technical support.' });

    }
  }

  getTotalAmount() {
    let grandTotal = 0;
    if (this.cartService.cartDetailList && this.cartService.cartDetailList.length > 0) {
      this.cartService.cartDetailList.forEach(Item => {
        const subTotal = Item.CartDetailUnitCost * Item.CartDetailQTY;
        grandTotal = grandTotal + subTotal;
      });
    }
    return grandTotal;  
  }

  async updateCustomerCart(cartDetailItem: CartDetail) {
    const data = await this.cartService.UdateLineItemQty(cartDetailItem);
    if (data) {
      this.messageService.add({ key: 'apptst', severity: 'success', summary: 'Saved', detail: 'Cart is updated!.' });
    } else {
      this.messageService.add({ key: 'apptst', severity: 'error', summary: 'Error', detail: 'Error in updating cart!.' });
    }
  }
}
