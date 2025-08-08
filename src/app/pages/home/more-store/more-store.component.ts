import { Component, OnInit, EventEmitter, ViewEncapsulation, Input, SimpleChanges, Output } from '@angular/core';
import { ItemService } from 'src/app/services/ItemService';
import { LazyLoadEvent } from 'primeng/api';
import { Router } from '@angular/router';
import { Item, Customer } from 'src/app/shared/models';
import { BasePageComponent } from 'src/app/shared/base.page.component';
import { environment } from 'src/environments/environment';
import { CartService } from 'src/app/services';
import { CommonData } from 'src/app/services/CommonData.service';

@Component({
  selector: 'more-store',
  templateUrl: './more-store.component.html',
  styleUrls: ['./more-store.component.scss'],
})
export class MoreStoreComponent extends BasePageComponent implements OnInit {

  @Input() itemClasses: any[];

  items: any;
  lazyLoadEvent: LazyLoadEvent;
  serverPath = environment.serverAPIURL;
  allowChangeRoute = false;
  @Output() onItemClicked =  new EventEmitter();

  token = '';
  currentUser:Customer;

  constructor(private itemService: ItemService,
    private cartService: CartService,
    private router: Router) {
      super();
  }

  ngOnInit() {
    this.token = CommonData.getCurrentToken();
    this.currentUser = CommonData.getCurrentCustomer();
  }




  ngOnChanges(changes: SimpleChanges) {
    if (changes && changes.itemClasses && changes.itemClasses.currentValue) {
      this.itemClasses =  changes.itemClasses.currentValue;
    }
  }

  onItemClassClicked($event) {
    this.onItemClicked.emit($event);
   }

}
