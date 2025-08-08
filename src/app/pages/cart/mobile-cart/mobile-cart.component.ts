import {
  Component,
  OnInit,
  ViewEncapsulation,
  EventEmitter,
  Input,
  SimpleChanges,
  Output,
} from "@angular/core";
import { BasePageComponent } from "src/app/shared/base.page.component";
import { Router } from "@angular/router";
import { NavbarService } from "src/app/pages/nav-bar/nav-bar.service";
import { Customer, ItemClass, Item } from "../../../shared/models";
import { CommonData } from "src/app/services/CommonData.service";
import { ItemClassService, CartService, CustomerService } from "src/app/services";

@Component({
  selector: "mobile-cart",
  templateUrl: "./mobile-cart.component.html",
  styleUrls: ["./mobile-cart.component.scss"],
  encapsulation: ViewEncapsulation.None,
})
export class MobileCartrComponent extends BasePageComponent implements OnInit {

  constructor(
    protected router: Router,
    public customerService: CustomerService,
    public cartService: CartService,
  ) {
    super();
  }

  customer:Customer;
  ngOnInit() {

    this.customer = CommonData.getCurrentCustomer();
    if(!this.customer){
      this.router.navigateByUrl("/login");
    }
  }

  isItemInCart(item: Item) {
    return this.cartService.cartDetailList.find(
      x => x.CartDetailItemId == item.ItemId
    );
  }

  isAnyItemInCart() {
    //console.log(this.cartService.cart && this.cartService.cartDetailList && this.cartService.cartDetailList.length);
    return (
      this.cartService.cart &&
      this.cartService.cartDetailList &&
      this.cartService.cartDetailList.length
    );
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
    } else {
      // this.cartDetailItem = $event;
      // this.displayLoginForm = true;
    }
  }

  emptyCart() {
    
  }

  checkout() {
    this.router.navigateByUrl('/checkout');
  }

}
