import {
  Component,
  OnInit,
  ViewEncapsulation,
  EventEmitter,
  Input,
  SimpleChanges,
  Output, Inject,
} from "@angular/core";
import { BasePageComponent } from "src/app/shared/base.page.component";
import { Router } from "@angular/router";
import { NavbarService } from "src/app/pages/nav-bar/nav-bar.service";
import { Customer, ItemClass } from "../models";
import { CommonData } from "src/app/services/CommonData.service";
import { ItemClassService, CartService } from "src/app/services";
import { WINDOW } from '@ng-toolkit/universal';

@Component({
  selector: "mobile-navbar",
  templateUrl: "./mobile-navbar.component.html",
  styleUrls: ["./mobile-navbar.component.scss"],
  encapsulation: ViewEncapsulation.None,
})
export class MobileNavbarComponent extends BasePageComponent implements OnInit {
  customer: Customer;
  isShowSearch = false;

  showMegaMenu = false;
  itemClasses: ItemClass[] = [];
  defaultItemClasses: ItemClass[] = [];

  constructor(@Inject(WINDOW) private window: Window, 
    protected router: Router,
    public navbarService: NavbarService,
    private itemClassService: ItemClassService,
    public cartService: CartService,
  ) {
    super();
  }
  appURL:string="https://play.google.com/store/apps/details?id=pk.com.punjabcashandcarry.punjab";
  ngOnInit() {

    console.log(this.window.navigator.userAgent);
    if(this.window.navigator.userAgent.match(/Android/i) || this.window.navigator.userAgent.toLowerCase().indexOf("android")>-1) { 
      this.appURL = 'https://play.google.com/store/apps/details?id=pk.com.punjabcashandcarry.punjab';
    }    
    if(this.window.navigator.userAgent.match(/Iphone/i) || this.window.navigator.userAgent.toLowerCase().indexOf("iphone")>-1) { 
      this.appURL = 'https://play.google.com/store/apps/details?id=pk.com.punjabcashandcarry.punjab';
    }    


    this.customer = CommonData.getCurrentCustomer();
    this.loadLists();
  }

  async loadLists() {
    let itemClass: ItemClass[] = [];
    let list = await this.itemClassService.getAllWithChildren(itemClass);
    list = list.filter((x) => x.ItemClassId == 1);
    if (list.length > 0) {
      this.itemClasses = list[0].children;
      this.defaultItemClasses = this.itemClasses;
    }
    this.addIconStatus();
  }

  addIconStatus() {
    this.itemClasses.map((itemClass) => {
      itemClass["toggleExpandIcon"] = true;
      itemClass["backgroundColor"] = null;
      itemClass["color"] = null;
      if (itemClass.children) {
        itemClass.children.map((itemClassChildren) => {
          itemClassChildren["backgroundColor"] = null;
          itemClassChildren["toggleExpandIcon"] = true;
          itemClassChildren["color"] = null;
          return itemClassChildren;
        });
      }
      return itemClass;
    });
  }

  toggleMenu() {
    this.showMegaMenu = !this.showMegaMenu;
    if (!this.showMegaMenu) {
      this.resetMenu();
    }
  }

  openNav() {
    document.getElementById("mySidenav").style.width = "100%";
  }

  closeNav() {
    document.getElementById("mySidenav").style.width = "0";
    this.showMegaMenu = false;
    this.resetMenu();
  }

  changeRoute (url: string) {
    this.closeNav();
    this.router.navigateByUrl(url);
  }


  // menu lis setting  or Navbar4

  level2Items: any[] = [];
  listBackgroundColor: string = this.stPrimaryDarkHexColor4;
  isShowLevel3 = false;
  level3BackgroundColor: string = this.stPrimaryDarkHexColor4;
  level3Items: any[] = [];
  level3DefaultItems: any[] = [];
  isShowLevel4 = false;
  isShowDefaultLevel4 = false;
  level4Items: any[] = [];

  currentLevel2SelectedItem: ItemClass = null;
  currentLevel3SelectedItem: ItemClass = null;

  setSelectedItemClassLevel2(item: ItemClass) {
    this.itemClasses = this.itemClasses.filter(
      (x) => x.ItemClassId == item.ItemClassId
    );
  }

  checkIfLevel2ItemAlreadySelected(item: ItemClass): boolean {
    if (!this.currentLevel2SelectedItem) {
      return false;
    } else if (
      this.currentLevel2SelectedItem &&
      this.currentLevel2SelectedItem.ItemClassId == item.ItemClassId
    ) {
      return true;
    } else {
      return false;
    }
  }

  resetLevel2() {
    this.level3Items = [];
    this.level4Items = [];
    this.currentLevel2SelectedItem = null;
    this.currentLevel3SelectedItem = null;
    this.itemClasses = this.defaultItemClasses;
  }

  setLevel3List(item) {
    if (this.checkIfLevel2ItemAlreadySelected(item)) {
      this.resetLevel2();
      return;
    }
    this.currentLevel2SelectedItem = item;
    this.level3Items = item.children;
    this.isShowLevel3 = true;
    this.setSelectedItemClassLevel2(item);
    this.resetLevel4();
  }

  resetLevel3() {
    this.isShowLevel3 = false;
    this.level3Items = [];
  }

  setSelectedItemClassLevel3(item: ItemClass) {
    this.level3Items = this.level3Items.filter(
      (x) => x.ItemClassId == item.ItemClassId
    );
  }

  checkIfLevel3ItemAlreadySelected(item: ItemClass): boolean {
    if (!this.currentLevel3SelectedItem) {
      return false;
    } else if (
      this.currentLevel3SelectedItem &&
      this.currentLevel3SelectedItem.ItemClassId == item.ItemClassId
    ) {
      return true;
    } else {
      return false;
    }
  }

  setLevel4List(item) {
    if (this.checkIfLevel3ItemAlreadySelected(item)) {
      this.level3Items = this.level3DefaultItems;
      return;
    }
    this.currentLevel3SelectedItem = item;
    this.level4Items = item.children;
    this.isShowLevel4 = true;
    this.setSelectedItemClassLevel3(item);
  }

  resetLevel4() {
    this.currentLevel3SelectedItem = null;
    this.isShowLevel4 = false;
    this.level4Items = [];
  }

  itemClassSelected(itemClass: ItemClass, level: 2 | 3 | 4) {
    let url = "";
    if (this.router.url === "/shop/item-class") {
      url = `shop`;
    } else {
      url = `shop/item-class`;
    }
    let route = this.router.config.find((r) => r.path === url);
    route.data = {
      itemClassId:
        level == 2 ? this.currentLevel2SelectedItem.ItemClassId : null,
      itemClassName:
        level == 2 ? this.currentLevel2SelectedItem.ItemClassName : null,
      subItemClassId:
        level == 3 ? this.currentLevel3SelectedItem.ItemClassId : null,
      subItemClassName:
        level == 3 ? this.currentLevel3SelectedItem.ItemClassName : null,
      subItemLevel4ClassId: level == 4 ? itemClass.ItemClassId : null,
      subItemLevel4ClassName: level == 4 ? itemClass.ItemClassName : null,
      // itemClassLevel: 4
    };
    this.showMegaMenu = false;
    this.resetMenu();
    this.closeNav();
    this.router.navigateByUrl(url);
  }

  resetMenu() {
    this.level3Items = [];
    this.level4Items = [];
    this.currentLevel2SelectedItem = null;
    this.currentLevel3SelectedItem = null;
    this.itemClasses = this.defaultItemClasses;
    this.resetColors();
  }

  adjustColor(itemClass: ItemClass, items: ItemClass[]) {
    items.map((x) => {
      if (x.ItemClassId != itemClass.ItemClassId) {
        x["backgroundColor"] = null;
        x["color"] = null;
      }
      return x;
    });
    itemClass["color"] = "#fff";
    itemClass["backgroundColor"] = this.listBackgroundColor;
  }

  resetColors() {
    this.defaultItemClasses.map((x) => {
      x["backgroundColor"] = null;
      x["color"] = null;
      return x;
    });
    this.itemClasses = this.defaultItemClasses;

    this.level3DefaultItems.map((x) => {
      x["backgroundColor"] = null;
      x["color"] = null;
      return x;
    });
    this.level3Items = this.level3DefaultItems;

    this.level4Items.map((x) => {
      x["backgroundColor"] = null;
      x["color"] = null;
      return x;
    });
  }

  onClick(event) {
    this.showMegaMenu = false;
    this.resetMenu();
  }
  getLoginOpitonStatus(){

    let isLoggedIn = this.navbarService.getLoginOpitonStatus();
    if(isLoggedIn && !this.customer){
      this.customer = CommonData.getCurrentCustomer();
    }

    return isLoggedIn;

  }
  // item search
  onEnterKeySearch($event) {
    if (
      this.router.url == "/shop/item-class" ||
      this.router.url == "/shop" ||
      this.router.url == "/shop/my-item-list"
    ) {
      this.navbarService.onSearch.next($event);
    } else {
      this.router.navigate(["/shop",$event]);
    }
  }

  
}
