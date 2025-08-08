import {
  Component,
  OnInit,
  ViewEncapsulation,
  ElementRef,
  OnDestroy,
} from "@angular/core";
import { ItemService } from "src/app/services/ItemService";
//import { SelectItem, LazyLoadEvent, MenuItem } from 'primeng/api';
import { environment } from "src/environments/environment";
import { CommonData } from "src/app/services/CommonData.service";
import { PaginationData } from "src/app/shared/utility/response";
import {
  ItemClassService,
  CartService,
  CartDetailService,
} from "src/app/services";
import { AppInjector } from "src/app/app.module";
import {
  ActivatedRouteSnapshot,
  Router,
  ActivatedRoute,
} from "@angular/router";
import { BasePageComponent } from "src/app/shared/base.page.component";
import { ItemClass, Item, CartDetail } from "src/app/shared/models";
import { NavbarService } from "../nav-bar/nav-bar.service";
import { Subscription, Subject } from "rxjs";
import { $ } from "protractor";
import { SelectItem, LazyLoadEvent, MenuItem } from 'primeng/api';

export interface Filters {
  label: string;
  value: any;
  filterType: string;
  description?: string;
  itemClassLevel?: number;
}

@Component({
  selector: "shop",
  templateUrl: "./shop.component.html",
  styleUrls: ["./shop.component.scss"],
  encapsulation: ViewEncapsulation.None,
  // host: {
  //   "(document:click)": "onShopClick($event)",
  // },
})
export class ShopComponent extends BasePageComponent
  implements OnInit, OnDestroy {
  notscrolly = false;
  notEmptyPost = true;

  filters: Filters[] = [];
  filter: Filters;
  filtersWithDescription: any[] = [];
  items: any;

  sortList: SelectItem[] = [];
  selectedFilter: any = null;
  serverPath = environment.serverAPIURL;
  token = "";
  where = {};
  order = [];

  lazyLoadEvent: LazyLoadEvent;
  paginationData: PaginationData;

  itemClassService: ItemClassService;
  itemClassLevel2List: SelectItem[];
  limitedItemClassLevel2List: SelectItem[] = [];
  itemClassLevel3List: SelectItem[] = [];
  itemClassId: any;
  itemClassName: any;
  subItemClassId: any;
  currentSelectedCategory: string = "";
  itemClassListsOnSearch: any[] = [];
  isShowItemClassListsOnSearch: boolean = false;
  searchSubscription: Subscription;
  searchResultText = "";

  resultRecordsString = null; // result string after searching
  totalRecords = null; // result string after searching
  fetchRecords = null; // result string after searching
  categories: SelectItem[];

  crumbs: MenuItem[];
  home: MenuItem;

  myItemClasses: any[];
  currentMyItemClass = null; // this will be used to work properly on geting more lists if scrol down.
  checked = false;
  selectedSearchCategory = null;
  showMegaMenu = false;

  // searching
  searchText = "";

  selectedItemClassIds = [];
  selectedSearchString = "";
  //minDeliveryCharges:number;
  constructor(
    private itemService: ItemService,
    private route: ActivatedRoute,
    public cartService: CartService,
    private navbarService: NavbarService,
    private router: Router,
    public cartDetailService: CartDetailService,
    private _shopMenu: ElementRef
  ) {
    super();
    this.itemClassService = AppInjector.get(ItemClassService);
    this.qtyChanged
      .debounceTime(1000) // wait 1 sec after the last event before emitting last event
      .distinctUntilChanged() // only emit if value is different from previous value
      .subscribe(model => {
        // Call your function which calls API or do anything you would like do after a lag of 1 sec
        this.updateCustomerCart(model);
        });
  }

  async ngOnInit() {
    this.token = CommonData.getCurrentToken();

    // text searchbox
    this.searchText = this.navbarService.filterItemProduct;
    this.navbarService.filterItemProduct = "";

    // my list
    this.currentMyItemClass = null;
    this.myItemClasses = [];

    ///this.sortList = [];
    this.getSortList();

    this.lazyLoadEvent = new Object();
    this.resetLazyLoadEvent();

    this.crumbs = [];
    this.home = { icon: "pi pi-home", routerLink: "/home" };

    this.itemClassLevel3List = [];

    this.route.data.subscribe((data) => {
      if (Object.keys(data).length > 0) {
        // level 2
        if (data.itemClassId) {
          this.where["ItemItemClassIds"] = [data.itemClassId];
        }
        // level 3
        if (data.subItemClassId) {
          this.where["ItemItemClassIds"] = [data.subItemClassId];
        }
        // level 4
        if (data.subItemLevel4ClassId) {
          this.where["ItemItemClassIds"] = [data.subItemLevel4ClassId];
        }

        // current itemclass of any level string showing the current name
        if (data.subItemLevel4ClassName) {
          this.currentSelectedCategory = data.subItemLevel4ClassName;
        } else if (data.subItemClassName) {
          this.currentSelectedCategory = data.subItemClassName;
        } else if (data.itemClassName) {
          this.currentSelectedCategory = data.itemClassName;
        }

        // handling my item lists
        if (data.isMyItemClass) {
          this.myItemClasses = data.myItemClasses;
        }
        this.reset();
        this.showFilterItems();
      } else {
        this.loadLists();
      }
    });
    // this.loadLists();

    this.subscribe();
    this.getCustomerCart();
  }

  ngOnDestroy() {
    if (this.searchSubscription) {
      this.searchSubscription.unsubscribe();
    }
  }

  subscribe() {
    this.searchSubscription = this.navbarService.onSearch.subscribe((val) => {
      if (val) {
        delete this.where["ItemItemClassIds"];
        this.filtersWithDescription = [];
        this.currentMyItemClass = null;
        this.myItemClasses = [];
        this.searchText = val;
        this.navbarService.filterItemProduct = "";
        this.resetAll();
        this.showFilterItems();
      }
    });
  }

  reset() {
    this.currentSelectedItemClasses = [];
  }

  resetAll() {
    this.currentSelectedItemClasses = [];
    this.selectedSearchCategory = "";
    this.selectedSearchString = "";
    this.totalRecords = 0;
    this.itemClassListsOnSearch = [];
  }

  getSortList() {
    this.sortList = [
      { label: "By Relevance", value: null },
      { label: "Price low to high", value: "OrderByPriceLowToHigh" },
      { label: "Price high to low", value: "OrderByPriceHighToLow" },
    ];
  }

  async loadLists() {
    this.getItemClassLevel2List();
  }

  async getItemClassLevel2List() {
    this.itemClassLevel2List = await this.itemClassService.getAllByLevel(2, 1);
    this.showFilterItems();
  }

  async showFilterItems($event?: LazyLoadEvent) {
    this.notEmptyPost = true;

    if ($event) {
      this.lazyLoadEvent = $event;
    } else {
      this.resetLazyLoadEvent();
    }

    //const otherData = { Order: this.order };
    const otherData = { Order: this.order };

    this.confirmForItemSearch();
    this.confirmMyItemLists();

    /*this.setItemsToCrumb();*/

    const tempItems = await this.itemService.getAllLLCustomer(
      this.where,
      this.lazyLoadEvent,
      otherData
    );

    if ($event) {
      if (tempItems) {
        if (this.items) {
          this.items = this.items.concat(tempItems);
        } else {
          this.items = tempItems;
        }
      } else {
        this.items = this.items || [];
      }
    } else {
      this.items = tempItems;
    }

    this.notscrolly = true;
    this.notEmptyPost = false;

    // this is where i will handle the lists coming from search
    this.checkAndSetItemClassListOnSearch(this.itemService.lastResponseStatus);

    // this.paginationData = this.itemService.lastResponseStatus.paginationData;

    this.setImageUrl();

    // temp for favorite
    // this.setFavourite();

    // TODO should be remove after the search click
    // if(this.searchText) {
    //   this.searchText = null;
    // }
  }

  setImageUrl() {
    this.items.map((item) => {
      item["newImageUrl"] =
        item.ItemImages && item.ItemImages.length > 0
          ? this.serverPath +
            item.ItemImages[0].ItemImageFileName +
            "?token=" +
            this.token
          : "assets/images/item-default.jpeg";
      return item;
    });
  }

  confirmForItemSearch() {
    if (this.searchText) {
      this.where["SearchString"] = this.searchText;
    }
  }

  /*setItemsToCrumb() {
    if (this.where["ItemItemClassId"]) {
      this.addItemToCrumbs(this.where["ItemItemClassId"]);
    }
  }*/

  confirmMyItemLists() {
    if (
      this.myItemClasses &&
      this.myItemClasses.length > 0 &&
      !this.searchText &&
      !this.isFilterById
    ) {
      if (this.currentMyItemClass) {
        this.where["SearchString"] = this.currentMyItemClass;
      } else {
        this.currentMyItemClass = this.myItemClasses[0]["ItemClassName"];
        this.where["SearchString"] = this.currentMyItemClass;
      }
      if(this.where["ItemItemClassIds"] && this.where["ItemItemClassIds"].length == 0) {
        delete this.where["ItemItemClassIds"];
      }

    }
  }


  currentSelectedItemClasses: ItemClass[] = [];
  currentlySelectedItemClassId: number = null;

  filterByItemClass($event) {
    this.itemClassListsOnSearch = [];
    const itemClasses = [...new Set($event)];

    this.addToCurrentSelectedItemClasses(itemClasses);
    if (itemClasses) {
      // this.where["ItemItemClassIds"] = itemClasses.map(
      //   (x) => x["ItemItemClassId"]
      // );
      const lastItemIndex = itemClasses.length - 1;
      if (lastItemIndex > -1) {
        this.where["ItemItemClassIds"] = [itemClasses[lastItemIndex]["ItemItemClassId"]];
      } else {
        this.where["ItemItemClassIds"] = []; 
      }
      const itemClassNames = itemClasses
        .map((x) => x["ItemClassName"])
        .join(", ");
      this.currentSelectedCategory = itemClassNames;
      this.showFilterItems();
    }
  }

  addToCurrentSelectedItemClasses(itemClasses: any[]) {
    this.currentSelectedItemClasses = [];
    itemClasses.forEach((item) => {
      this.currentSelectedItemClasses.push(item);
    });
  }

  removeFromCurrentSelectedItemClasses(itemClass: ItemClass) {
    console.log(itemClass);
  }

  isFilterById = false;

  filterByItemClassId($event) {
    this.isFilterById = true;
    this.where["ItemItemClassIds"] = [$event];
    this.showFilterItems();
  }

  filterByMyItemClass($event) {
    this.isFilterById = false;
    this.currentMyItemClass = $event;
    delete this.where["ItemItemClassIds"];
    this.reset();
    this.where["SearchString"] = this.currentMyItemClass;
    this.showFilterItems();
  }

  // this function will be used to update list when lists are provide by using product search in the otherdata.
  checkAndSetItemClassListOnSearch(lastResponseStatus: any) {
    // setting the result record string accordingly.
    if (lastResponseStatus && lastResponseStatus["paginationData"]) {
      this.totalRecords = lastResponseStatus["paginationData"].totalRecords;
      let selectedItemClass = "";
      if (
        lastResponseStatus["otherdata"] &&
        lastResponseStatus["otherdata"].length == 1
      ) {
        selectedItemClass = `in ${lastResponseStatus["otherdata"][0].ItemClassName}`;
      }
      const searchItemName =
        this.searchText || this.currentMyItemClass || selectedItemClass;

      if (searchItemName) {
        this.resultRecordsString = `Showing results for "${searchItemName} "`;
      } else {
        this.resultRecordsString = null;
      }

      this.itemClassListsOnSearch = [
        // ...itemClassList,
        ...lastResponseStatus["otherdata"],
      ];

      this.itemClassListsOnSearch.forEach((item) => {
        item["value"] = item.ItemItemClassId;
        item["label"] = item.ItemClassName;
        return item;
      });

      this.removeSelectedItems();
    }
  }

  removeSelectedItems() {
    console.log(this.itemClassListsOnSearch);
    console.log(this.currentSelectedItemClasses);
    console.log(this.currentSelectedItemClasses.map((x) => x["ItemItemClassId"]));
    this.itemClassListsOnSearch = this.itemClassListsOnSearch.filter(
      (itemClass) => !this.currentSelectedItemClasses.map((x) => x["ItemItemClassId"]).includes(itemClass.ItemItemClassId)
    );
    console.log(this.itemClassListsOnSearch);
    console.log(this.currentSelectedItemClasses);
  }

  // price range filter
  filterByPriceRange($event) {
    /*this.removeFilterByFilterType("Price");
    this.filters.push($event);
    this.filtersWithDescription.push($event.description);*/

    this.where["ItemCurSale"] = $event.value;
    this.showFilterItems();
  }

  resetFilters() {
    this.filters = [];
  }

  /*removeFilterByFilterType(filterType: string) {
    this.filters.forEach((item, index) => {
      if (item.filterType == filterType) {
        this.filters.splice(index, 1);
        this.filtersWithDescription.splice(index, 1);
      }
    });
  }*/

  // sorting

  sortByPrice(option: any) {
    this.order = option;
    //this.order = ["ItemCurSale", option];
    this.showFilterItems();
    
  }

  // generic settings

  isItemInCart(item: Item) {
    return this.cartService.cartDetailList.find(
      (x) => x.CartDetailItemId == item.ItemId
    );
  }

  onScroll() {
    if (this.notscrolly && !this.notEmptyPost) {
      // this.spinner.show();
      this.notscrolly = false;
      this.lazyLoadEvent.first = this.items.length;
      if (this.items.length >= this.lazyLoadEvent.rows) {
        this.showFilterItems(this.lazyLoadEvent);
      }
    }
  }

  resetLazyLoadEvent() {
    this.lazyLoadEvent.first = 0;
    this.lazyLoadEvent.rows = 12;
  }

  addItemToCrumbs(id: number) {
    this.crumbs = [];
    let level2Item = null;
    let level3item = null;

    if (this.itemClassLevel3List && this.itemClassLevel3List.length > 0) {
      level3item = this.itemClassLevel3List.find((x) => x.value == id);
      if (
        level3item &&
        level3item["ItemClassLevel"] == 3 &&
        level3item["ItemClassParentId"]
      ) {
        const level2Id = level3item["ItemClassParentId"];
        if (this.itemClassLevel2List) {
          level2Item = this.itemClassLevel2List.find(
            (x) => x.value == level2Id
          );
        }
        if (level2Item) {
          this.crumbs.push({
            label: level2Item["ItemClassName"],
            id: level2Id ? level2Id.toString() : null,
            command: function () {
              this.filterByItemClassId(level2Id);
            },
          });

          this.crumbs.push({
            label: level3item["ItemClassName"],
            id: id ? id.toString() : null,
            command: function () {
              this.filterByItemClassId(id);
            },
          });
        }
        return;
      }
    }

    if (this.itemClassLevel2List && this.itemClassLevel2List.length > 0) {
      level2Item = this.itemClassLevel2List.find((x) => x.value == id);
      if (level2Item) {
        this.crumbs.push({
          label: level2Item["ItemClassName"],
          id: id ? id.toString() : null,
          command: function () {
            this.filterByItemClassId(id);
          },
        });
      }
    }
  }

  // checkout cart component things

  async getCustomerCart() {
    const customer = CommonData.getCurrentCustomer();
    this.cartService.getCustomerCart(customer);
    this.navbarService.setCartItemsTotal(
      this.cartService.getCartDetailItemsTotal()
    );
    // this.setImageUrl();
  }

  checkout() {
    this.router.navigate(["/checkout"]);
  }

  async removeCartDetailItem(cartDetailItem: CartDetail) {
    //const response = await this.cartDetailService.delete(cartDetailItem);
    cartDetailItem.CartDetailQTY = 0;
    const response = await this.cartService.UdateLineItemQty(cartDetailItem);
    if (response.length > 0) {
      // this.cartService.cartDetailList = this.cartService.cartDetailList.filter(
      //   (item) => cartDetailItem.CartDetailId !== item.CartDetailId
      // );
      // this.navbarService.setCartItemsTotal(
      //   this.cartService.cartDetailList.length
      // );
      // this.messageService.add({
      //   key: "apptst",
      //   severity: "success",
      //   summary: "Deleted",
      //   detail: "Item removed from cart.",
      // });
    } else {
      this.messageService.add({
        key: "apptst",
        severity: "error",
        summary: "Error",
        detail: "Something went wrong, please contact technical support.",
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

  qtyChanged: Subject<any> = new Subject<any>();

  decrementQty(cartDetail: CartDetail) {
    if (
      cartDetail &&
      cartDetail.CartDetailQTY &&
      cartDetail.CartDetailQTY > 0
    ) {
      cartDetail.CartDetailQTY = cartDetail.CartDetailQTY - 1;
      this.qtyChanged.next(cartDetail);
      // this.updateCustomerCart(cartDetail);
    }
  }

  incrementQty(cartDetail: CartDetail) {
    if (cartDetail && cartDetail.CartDetailQTY) {
      cartDetail.CartDetailQTY = cartDetail.CartDetailQTY + 1;
      this.qtyChanged.next(cartDetail);
      // this.updateCustomerCart(cartDetail);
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

  onShopClick(event) {
    if (!this._shopMenu.nativeElement.contains(event.target)) {
      this.showMegaMenu = false;
    }
    // or some similar check
  }

  isAnyItemInCart() {
    return (
      this.cartService.cart &&
      this.cartService.cartDetailList &&
      this.cartService.cartDetailList.length
    );
  }
}
