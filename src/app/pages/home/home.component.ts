import {
  Component,
  OnInit,
  ViewEncapsulation,
  EventEmitter,
  Input, Inject
} from "@angular/core";
import { CommonData } from "src/app/services/CommonData.service";
import { NavbarService } from "../nav-bar/nav-bar.service";
import { LazyLoadEvent } from 'primeng/api';
import { ItemClassService } from "src/app/services";
import { Router } from '@angular/router';
import { ItemClass } from 'src/app/shared/models';
import { WINDOW } from '@ng-toolkit/universal';
//var utils = require("nativescript-utils");
//import * as utils from ("nativescript-utils");
//import { handleOpenURL, AppURL } from 'nativescript-urlhandler';

@Component({
  selector: "app-home1",
  templateUrl: "./home.component.html",
  styleUrls: ["./home.component.scss"]
})
export class HomeComponent implements OnInit {
  itemClasses: any;
  lazyLoadEvent: LazyLoadEvent;
  itemClassesWithChildren: ItemClass[] = [];
  constructor(@Inject(WINDOW) private window: Window, 
    public navbarService: NavbarService,
    private itemClassService: ItemClassService,
    private router: Router
  ) {}

  ngOnInit() {
    this.lazyLoadEvent = new Object();
    this.lazyLoadEvent.first = 0;
    this.lazyLoadEvent.rows = 9;
    this.loadLists();

    // console.log(window.navigator.userAgent);
    // let message = JSON.stringify(window.navigator.userAgent);
    // if(window.navigator.userAgent.match(/Android/i) || window.navigator.userAgent.toLowerCase().indexOf("android")>-1) { 
    //   window.location.href = 'http://play.google.com/store/apps/details?id=com.google.android.apps.maps';
    // }    
    // if(window.navigator.userAgent.match(/Iphone/i) || window.navigator.userAgent.toLowerCase().indexOf("iphone")>-1) { 
    //   window.location.href = 'http://play.google.com/store/apps/details?id=com.google.android.apps.maps';
    // }    

  }

  async loadLists() {
    this.itemClasses = await this.itemClassService.getAllByLevel( 2, 1);

    // let itemClass: ItemClass[] = [];
    // let list = await this.itemClassService.getAllWithChildren(itemClass);
    // list = list.filter(x => x.ItemClassId == 1);
    // if(list.length > 0) {
    //   this.itemClassesWithChildren = list[0].children;
    // }
    // this.addIconStatus();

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
}
