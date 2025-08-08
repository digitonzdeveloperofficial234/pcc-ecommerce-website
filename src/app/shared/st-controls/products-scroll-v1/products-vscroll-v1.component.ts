import {
  Component,
  OnInit,
  ViewEncapsulation,
  EventEmitter,
  Input,
  Output,
  SimpleChanges
} from "@angular/core";
import { LazyLoadEvent } from 'primeng/api';
import { environment } from "src/environments/environment";
import { ItemClassService, CartService, CustomerFavouriteService } from "src/app/services";
import { CommonData } from "src/app/services/CommonData.service";
import { Router } from "@angular/router";
import { BasePageComponent } from "../../base.page.component";
import { Item } from "../../models";

@Component({
  selector: "st-products-vscroll-v1",
  templateUrl: "./products-vscroll-v1.component.html",
  styleUrls: ["./products-vscroll-v1.component.scss"],
  encapsulation: ViewEncapsulation.None
})
export class StProductsVScrollV1Component extends BasePageComponent
  implements OnInit {
  @Input() items: any = [];
  @Input() title: string;
  @Input() backgroundColor?: string;
  @Input() showAllLabel="";
  @Input() showAllLink="/#";

  @Output() onAddToCartClicked = new EventEmitter();
  @Output() onViewProductDetailClicked = new EventEmitter();

  responsiveOptions: any;
  serverPath = environment.serverAPIURL;
  token = "";
  constructor(private router: Router, 
    public customerFavouriteService: CustomerFavouriteService,
    public cartService: CartService) {
    super();
    this.responsiveOptions = [
      {
        breakpoint: "1024px",
        numVisible: 7,
        numScroll: 3
      },
      {
        breakpoint: "768px",
        numVisible: 5,
        numScroll: 2
      },
      {
        breakpoint: "560px",
        numVisible: 1,
        numScroll: 1
      }
    ];
  }

  ngOnInit() {
    this.token = CommonData.getCurrentToken();
    console.log(this.items);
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


  async onAddToFavourite(item) {
    const itemId = item.ItemId
    let response = await this.customerFavouriteService.addToFavourite(itemId);
    // this.favouriteItemList.push(response);
    // CommonData.setCurrentFavItemList(this.favouriteItemList);
  }

  async onRemoveToFavourite(item: Item) {
    const itemId = item.ItemId
    let response = await this.customerFavouriteService.removeFromFavourite(itemId);
    if (response) {
      // const index = this.favouriteItemList.findIndex(x => x.CustomerFavouriteItemId == item.ItemId);
      // this.favouriteItemList.splice(index,1);
      // CommonData.setCurrentFavItemList(this.favouriteItemList);
      item = response;
    }
    
  }

}
