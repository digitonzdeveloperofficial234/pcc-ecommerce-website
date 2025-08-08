import { Component, OnInit, EventEmitter } from '@angular/core';
import { ItemService } from 'src/app/services/ItemService';
import { LazyLoadEvent } from 'primeng/api';
import { environment } from 'src/environments/environment';
import { CommonData } from 'src/app/services/CommonData.service';
import { CartService } from 'src/app/services';
import { Router } from '@angular/router';
import { ViewEncapsulation } from '@angular/core';
import { CartDetail, Item } from 'src/app/shared/models';
import { BasePageComponent } from 'src/app/shared/base.page.component';

@Component({
  selector: 'hot-items',
  templateUrl: './hot-items.component.html',
  styleUrls: ['./hot-items.component.scss'],

})
export class HotItemsComponent extends BasePageComponent implements OnInit {

  items: any;
  lazyLoadEvent: LazyLoadEvent;
  serverPath = environment.serverAPIURL;
  uploadedFiles: any[] = [];

  onCartCountChange = new EventEmitter();
  allowChangeRoute = false;

  displayLoginForm = false;
  cartDetailItem: Item = new Item();

 
  constructor(private itemService: ItemService,
    private cartService: CartService,
    private router: Router) {
      super();
  }

  ngOnInit() {
    this.lazyLoadEvent = new Object();
    this.lazyLoadEvent.first = 0;
    this.lazyLoadEvent.rows = 7 ;
    this.loadLists();
  }

  async loadLists() {
    this.items = await this.itemService.getAllLL(null , this.lazyLoadEvent);
  }

  async addToCart($event: Item) {
    let customer = CommonData.getCurrentCustomer();
    if (customer) {
      if ($event && $event.ItemId) {
        const data = await this.cartService.addToCart($event);
        if (data) {
          const countCart = data && data.Detail ? data.Detail.length : 0;
          this.onCartCountChange.emit(countCart);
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

  viewProductDetail($event) {
    if( $event && $event.ItemId) {
      this.router.navigate(['product-detail', $event.ItemId])
    }
  }
}
