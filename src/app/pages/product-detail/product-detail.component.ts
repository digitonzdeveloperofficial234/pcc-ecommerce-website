import {
  Component,
  OnInit,
  ViewEncapsulation,
  EventEmitter,
  Input
} from "@angular/core";
import Viewer from "viewerjs";
import { Item, ItemImage, CustomerFavourite } from "src/app/shared/models";
import { environment } from "src/environments/environment";
import { ActivatedRoute } from "@angular/router";
import { ItemService, CartService, CustomerFavouriteService } from "src/app/services";
import { CommonData } from "src/app/services/CommonData.service";
import { MessageService } from 'primeng/api';
import { BasePageComponent } from '../../shared/base.page.component';

@Component({
  selector: "product-detail",
  templateUrl: "./product-detail.component.html",
  styleUrls: ["./product-detail.component.scss"],
  encapsulation: ViewEncapsulation.Emulated
})
export class ProductDetailComponent extends BasePageComponent implements OnInit {
  qty: number = 1;
  item: Item;
  selectedImageUrl: string = null;
  serverPath = environment.serverAPIURL;
  token = "";
  itemImages: ItemImage[];
  responsiveOptions: any;

  displayLoginForm = false;
  cartDetailItem: Item = new Item();

  isDescription = false;
  isReviews = false;
  isQuestions = false;

  rating = 5;
  rating4 = 4;
  rating3 = 3;
  rating2 = 2;
  rating1 = 1;

  favouriteItemList: CustomerFavourite[];


  constructor(
    private activeRouter: ActivatedRoute,
    private itemService: ItemService,
    public cartService: CartService,
    public customerFavouriteService: CustomerFavouriteService
  ) {
    super();
  }

  async ngOnInit() {
    this.token = CommonData.getCurrentToken();
    let id = parseInt(this.activeRouter.snapshot.paramMap.get("id"));
    this.item = await this.itemService.getById(id);
    this.itemImages = [];

    for (let i = 0; i < this.item.ItemImages.length; i++) {
      let image: ItemImage;
      image = this.item.ItemImages[i];
      this.itemImages.push(image);
      if (i == 0) {
        this.selectedImageUrl =
          this.serverPath + image.ItemImageFileName + "?token=" + this.token;
      }
    }

    // const favItem =  this.favouriteItemList.find(favItem => favItem.CustomerFavouriteItemId == id);
    // if (favItem) {
    //   this.item['isFavourite'] = true;
    // } else  {
    //   this.item['isFavourite'] = false;
    // }
  }

  viewImages(id) {
    const viewer = new Viewer(document.getElementById(id), {
      inline: false,
      viewed() {
        viewer.zoomTo(1);
      }
    });
  }

  /*async addToCart($event) {
    if ($event && $event.ItemId) {
      $event['CartDetailQTY'] = this.qty;
      const data = await this.cartService.addToCart($event);
      if (data) {
        const countCart = data && data.Detail ? data.Detail.length : 0;
        // this.onCartCountChange.emit(countCart);
        this.messageService.add({
          key: "apptst",
          severity: "success",
          summary: "Saved",
          detail: "Item added to cart."
        });
      } else {
        this.messageService.add({
          key: "apptst",
          severity: "error",
          summary: "Error",
          detail: "Error not added to cart."
        });
      }
    } else {
      this.messageService.add({
        key: "apptst",
        severity: "error",
        summary: "Error",
        detail: "Error can not find item id."
      });
    }
  }*/

  async addToCart($event) {
    let customer = CommonData.getCurrentCustomer();
    if (customer) {
      if ($event && $event.ItemId) {
        const data = await this.cartService.addToCart($event);
        if (data) {
          this.messageService.add({ key: 'apptst', severity: 'success', summary: 'Saved', detail: 'Item added to cart.' });
        } else {
          this.messageService.add({ key: 'apptst', severity: 'error', summary: 'Error', detail: 'Error not added to cart.' });
        }
      } else {
        this.messageService.add({ key: 'apptst', severity: 'error', summary: 'Error', detail: 'Error can not find item id.' });
      }
    } else {
      this.cartDetailItem = $event
      this.displayLoginForm = true;
    }

  }

  isItemInCart(item:Item){
    return this.cartService.cartDetailList.find(x => x.CartDetailItemId == item.ItemId);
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
