import {
  Component,
  OnInit,
  Input,
  SimpleChanges,
  ViewEncapsulation,
  Output,
  EventEmitter
} from "@angular/core";
import { Router } from "@angular/router";
import { CartService } from "src/app/services";
import { MessageService } from 'primeng/api';
import { BasePageComponent } from "../../../shared/base.page.component";
import { Item, CartDetail } from "src/app/shared/models";
import { CommonData } from "src/app/services/CommonData.service";

@Component({
  selector: "products",
  templateUrl: "./products.component.html",
  styleUrls: ["./products.component.scss"],
  encapsulation: ViewEncapsulation.None
})
export class ProductsComponent extends BasePageComponent implements OnInit {
  @Input() items: any;
  displayLoginForm = false;
  cartDetailItem: Item = new Item();
  totalLazyItemsLength = 20;

  @Output() onScrolDown = new EventEmitter();

  constructor(public cartService: CartService, private router: Router) {
    super();
  }

  ngOnInit() {}

  ngOnChanges(changes: SimpleChanges) {
    if (changes && changes.items && changes.items.currentValue) {
      this.items = changes.items.currentValue;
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
    } else {
      this.cartDetailItem = $event;
      this.displayLoginForm = true;
    }
  }

  viewProductDetail($event) {
    if ($event && $event.ItemId) {
      this.router.navigate(["product-detail", $event.ItemId]);
    }
  }

  isItemInCart(item: Item) {
    return this.cartService.cartDetailList.find(
      x => x.CartDetailItemId == item.ItemId
    );
  }

  loggedInSuccessfully() {
    this.displayLoginForm = false;
  }

  loadItemsLazy($event) {
    this.onScrolDown.emit($event);
  }

  
}
