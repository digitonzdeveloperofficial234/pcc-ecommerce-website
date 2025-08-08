import {
  Component,
  OnInit,
  ViewEncapsulation,
  EventEmitter,
  Input,
  Output,
  SimpleChanges
} from "@angular/core";
//import { LazyLoadEvent } from 'primeng/api';
import { environment } from "src/environments/environment";
import { ItemClassService, CartService } from "src/app/services";
import { CommonData } from "src/app/services/CommonData.service";
import { Router } from "@angular/router";
import { BasePageComponent } from "../../base.page.component";
import { Item } from "../../models";

@Component({
  selector: "st-products-carousel-v2",
  templateUrl: "./products-carousel-v2.component.html",
  styleUrls: ["./products-carousel-v2.component.scss"],
  encapsulation: ViewEncapsulation.None
})
export class StProductsCarouselV2Component extends BasePageComponent
  implements OnInit {
  @Input() items: any = [];
  @Input() title: string;
  @Input() backgroundColor?: string;
  @Input() visibleItems?: number = 6;
  @Input() circular?: boolean = true;

  @Output() onAddToCartClicked = new EventEmitter();
  @Output() onViewProductDetailClicked = new EventEmitter();

  responsiveOptions: any;
  serverPath = environment.serverAPIURL;
  token = "";
  
  constructor(private router: Router, public cartService: CartService) {
    super();
  }

  ngOnInit() {
    this.token = CommonData.getCurrentToken();
  }

  addToCart(item: any) {
    this.onAddToCartClicked.emit(item);
  }

  viewProductDetail(item: any) {
    this.onViewProductDetailClicked.emit(item);
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes && changes.items) {
      this.items = changes.items.currentValue;
    }
  }

  isItemInCart(item: Item) {
    return this.cartService.cartDetailList.find(
      x => x.CartDetailItemId == item.ItemId
    );
  }
}
