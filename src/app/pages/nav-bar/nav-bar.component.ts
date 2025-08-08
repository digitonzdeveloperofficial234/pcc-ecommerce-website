import {
  Component,
  OnInit,
  ViewEncapsulation,
  EventEmitter,
  Input,
  ElementRef,
} from "@angular/core";
import { NavbarService } from "./nav-bar.service";
import { CommonData } from "src/app/services/CommonData.service";
import { AuthService } from "src/app/shared/utility/auth/auth.service";
import {
  CartService,
  CartDetailService,
  ItemClassService,
} from "src/app/services";
import { BasePageComponent } from "../../shared/base.page.component";
import { environment } from "src/environments/environment";
import { Router } from "@angular/router";
import { CartDetail, ItemClass, Customer } from "src/app/shared/models";
import { LocationService } from "src/app/services/LocationService";
import { Observable, Subject } from "rxjs";

@Component({
  selector: "st-nav-bar",
  templateUrl: "./nav-bar.component.html",
  styleUrls: ["./nav-bar.component.scss"],
  encapsulation: ViewEncapsulation.None,
  
  // host: {
  //   '(document:click)': 'onClick($event)',
  // },

})
export class NavBarComponent extends BasePageComponent implements OnInit {
  navbarColor = "";
  display = false;

  qty = 0;
  currentLocation: string = null;

  itemClasses: any[] = [];
  autoslideTime = 2000000000;

  itemClassesWithChildren: ItemClass[] = [];
  customer:Customer;

  constructor(
    private router: Router,
    public navbarService: NavbarService,
    private authService: AuthService,
    public cartService: CartService,
    public cartDetailService: CartDetailService,
    private locationService: LocationService,
    private itemClassService: ItemClassService,
    private _eref: ElementRef,  
  ) {
    super();
  }

  ngOnInit() {
    this.navbarColor =
      "navbar navbar-expand-lg navbar-dark  lighten-1 sticky-top " +
      this.stPrimaryLightColor1;
    this.customer = CommonData.getCurrentCustomer();
    if (this.customer && this.customer.CustomerId) {
      this.navbarService.setLoginOptionStatus(true);
      /*if (CommonData.getCurrentCart()) {
        this.navbarService.getAndSetCartTotal();
      }*/
      this.getCustomerCart();
    }else{
      this.navbarService.setLoginOptionStatus(false);
    }

    // this.cartItem = CommonData.getCurrentCart();
    // if (this.cartItem && this.cartItem.Detail) {
    //    this.cartDetailList = this.cartItem.Detail;
    // }
    this.getCurrentLocation();
    this.loadLists();
  }

  async getCustomerCart() {
    const customer = CommonData.getCurrentCustomer();
    this.cartService.getCustomerCart(customer);
    this.navbarService.setCartItemsTotal(
      this.cartService.getCartDetailItemsTotal()
    );
    // this.setImageUrl();
  }

  async loadLists() {
    let itemClass: ItemClass[] = [];
    let list = await this.itemClassService.getAllWithChildren(itemClass);
    list = list.filter(x => x.ItemClassId == 1);
    if(list.length > 0) {
      this.itemClassesWithChildren = list[0].children;
    }
    this.addIconStatus();
  }

  addIconStatus() {
    this.itemClassesWithChildren.map(itemClass => {
      itemClass["toggleExpandIcon"] = true;
      itemClass["backgroundColor"] = null;
      itemClass["color"] = null;
      if (itemClass.children) {
        itemClass.children.map(itemClassChildren => {
          itemClassChildren["backgroundColor"] = null;
          itemClassChildren["toggleExpandIcon"] = true;
          itemClassChildren["color"] = null;
      return itemClassChildren;
        });
      }
      return itemClass;
    });
  }


  itemClassClicked($event) {
    if($event.ItemClassId) {
      const url = `shop/item-class`;
      let route = this.router.config.find(r => r.path === 'shop/item-class');
      route.data = { itemClassId: $event.ItemClassId, itemClassName: $event.ItemClassName };
      this.router.navigateByUrl(url);
   }
  }

  checkout() {
    this.display = false;
    this.router.navigate(["/checkout"]);
  }

  async removeCartDetailItem(cartDetailItem: CartDetail) {
    const response = await this.cartDetailService.delete(cartDetailItem);
    if (response.length > 0) {
      this.cartService.cartDetailList = this.cartService.cartDetailList.filter(
        (item) => cartDetailItem.CartDetailId !== item.CartDetailId
      );
      this.navbarService.setCartItemsTotal(
        this.cartService.cartDetailList.length
      );
      this.messageService.add({
        key: "apptst",
        severity: "success",
        summary: "Deleted",
        detail: "Item removed from cart.",
      });
    } else {
      this.messageService.add({
        key: "apptst",
        severity: "error",
        summary: "Error",
        detail: "Something went wrong kindle contact technical support.",
      });
    }
  }

  getTotalAmount() {
    let grandTotal = 0;
    if (
      this.cartService.cartDetailList &&
      this.cartService.cartDetailList.length > 0
    ) {
      this.cartService.cartDetailList.forEach((Item) => {
        const subTotal = Item.CartDetailUnitCost * Item.CartDetailQTY;
        grandTotal = grandTotal + subTotal;
      });
    }
    return grandTotal;
  }

  CartDetailShippingCost() {
    return this.cartService.cart.CartShippingTotal || 0;
  }

  decrementQty(cartDetail: CartDetail) {
    if (
      cartDetail &&
      cartDetail.CartDetailQTY &&
      cartDetail.CartDetailQTY > 1
    ) {
      cartDetail.CartDetailQTY = cartDetail.CartDetailQTY - 1;
      this.updateCustomerCart(cartDetail);
    }
  }

  incrementQty(cartDetail: CartDetail) {
    if (cartDetail && cartDetail.CartDetailQTY) {
      cartDetail.CartDetailQTY = cartDetail.CartDetailQTY + 1;
      this.updateCustomerCart(cartDetail);
    }
  }

  async updateCustomerCart(cartDetailItem: CartDetail) {
    const data = await this.cartService.UdateLineItemQty(cartDetailItem);
    if (!data) {
      this.messageService.add({
        key: "cart",
        severity: "error",
        summary: "Error",
        detail: "Error in updating cart!.",
      });
    }
  }

  logout() {
    this.navbarService.setLoginOptionStatus(false);
    CommonData.clearLocalStorage();
    CommonData.clearSessionStorage();
    this.cartService.resetCart();
    this.router.navigateByUrl("/home");
  }

  showCartItems() {
    if (this.cartService.getCartDetailItemsTotal() != null) {
      this.display = true;
    }
  }

  onLocationChange(location) {
    this.currentLocation = location.LocationName;
    CommonData.setCurrentLocation(location);
    // TODO: AN you can reload the app here to reflect all the changes according to the location service
  }

  getCurrentLocation() {
    this.currentLocation =
      (CommonData &&
        CommonData.getCurrentLocation() &&
        CommonData.getCurrentLocation().LocationName) ||
      null;
    return this.currentLocation;
  }


  onClick(event) {
    console.log(event);
    if (!this._eref.nativeElement.contains(event.target)) {

    }
      // or some similar check
   }

 
}
