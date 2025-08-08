import { Component, OnInit, ViewEncapsulation } from "@angular/core";
import { ItemService } from "src/app/services/ItemService";
import { SelectItem, LazyLoadEvent, MenuItem } from 'primeng/api';
import { environment } from "src/environments/environment";
import { CommonData } from "src/app/services/CommonData.service";
import { PaginationData } from "src/app/shared/utility/response";
import { ItemClassService, CartService } from "src/app/services";
import { AppInjector } from "src/app/app.module";
import {
  ActivatedRouteSnapshot,
  Router,
  ActivatedRoute,
} from "@angular/router";
import { BasePageComponent } from "src/app/shared/base.page.component";
import { ItemClass, Item } from "src/app/shared/models";
import { NavbarService } from "../nav-bar/nav-bar.service";
import { Subscription } from "rxjs";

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
})
export class ShopComponent extends BasePageComponent implements OnInit {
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
  limitedItemClassLevel2List: SelectItem[];
  itemClassLevel3List: SelectItem[];
  itemClassId: any;
  itemClassName: any;
  subItemClassId: any;
  currentSelectedCategory: string = null;
  itemClassListsOnSearch: any[] = [];
  isShowItemClassListsOnSearch: boolean = false;
  searchSubscription: Subscription;
  searchResultText = "";

  resultRecordsString = null; // result string after searching

  colors = [
    { label: "Red", value: "red" },
    { label: "Blue", value: "blue" },
    { label: "Green", value: "green" },
  ];
  checkItems = [
    { label: "Nike", value: "Nike" },
    { label: "Adidas", value: "Adidas" },
    { label: "CA", value: "CA" },
  ];

  crumbs: MenuItem[];
  home: MenuItem;

  myItemClasses: any[];
  currentMyItemClass = null; // this will be used to work properly on geting more lists if scrol down.

  constructor(
    private itemService: ItemService,
    private route: ActivatedRoute,
    public cartService: CartService,
    private navbarService: NavbarService
  ) {
    super();
    this.itemClassService = AppInjector.get(ItemClassService);
  }

  async ngOnInit() {
    this.token = CommonData.getCurrentToken();
    this.currentMyItemClass = null;
    this.myItemClasses = [];
    this.sortList = [];
    this.sortList = [
      { label: "Price low to high", value: "asc" },
      { label: "Price high to low", value: "desc" },
    ];

    this.lazyLoadEvent = new Object();
    this.resetLazyLoadEvent();

    this.crumbs = [];
    this.home = { icon: "pi pi-home", routerLink: "/home" };

    this.itemClassLevel3List = [];
    this.setItemClassLevel3ListFromRoute();
    this.loadLists();

    this.subscribe();
  }

  subscribe() {
    this.searchSubscription = this.navbarService.onSearch.subscribe((val) => {
      if (val) {
        this.isShowItemClassListsOnSearch = false;
        delete this.where["ItemItemClassId"];
        this.filtersWithDescription = [];
        this.currentMyItemClass = null;
        this.myItemClasses = [];
        this.showFilterItems();
      }
    });
  }

  getSortList() {
    this.sortList = [
      { label: "Price low to high", value: "asc" },
      { label: "Price high to low", value: "desc" },
    ];
    return [
      { label: "Price low to high", value: "asc" },
      { label: "Price high to low", value: "desc" },
    ];
  }

  async loadLists() {
    this.getItemClassLevel2List();
  }

  async getItemClassLevel2List() {
    this.itemClassLevel2List = await this.itemClassService.getAllByLevel(2, 1);
    if (!this.itemClassId && this.itemClassLevel2List.length > 0) {
      const itemClass = this.itemClassLevel2List[0];
      this.itemClassId = itemClass["ItemClassId"];
      this.itemClassName = itemClass["ItemClassName"];
      //  this.crumbs.push({label: itemClass["ItemClassName"]});
      this.addItemToCrumbs(
        itemClass["ItemClassName"],
        itemClass["ItemClassId"],
        2
      );
      this.currentSelectedCategory = itemClass["ItemClassName"]; // for showing the current selected category
      this.getItemClassLevel3List();
    }
  }

  // anything from send from route will be handled here in this function.
  setItemClassLevel3ListFromRoute() {
    this.route.data.subscribe((data) => {
      if (data) {
        // level 2
        if (data.itemClassId) {
          this.itemClassId = data.itemClassId;
          this.getItemClassLevel3List();
        }
        // level 3
        if (data.subItemClassId) {
          this.subItemClassId = data.subItemClassId;
        }
        // level 4
        if (data.subItemLevel4ClassId) {
          this.subItemClassId = data.subItemClassId;
        }



        // current itemclass of any level string showing the current name
        if (data.subItemLevel4ClassName) {
          this.currentSelectedCategory = data.subItemLevel4ClassName; 
        } else if (data.subItemClassName) {
          this.currentSelectedCategory = data.subItemClassName;
        } else if(data.itemClassName) {
            this.currentSelectedCategory = data.itemClassName;
        }
        
        if (data.itemClassName) {
          this.itemClassName = data.itemClassName;
        }

        // level 2 item adding to crum
        if (data.itemClassName && data.itemClassId) {
          this.addItemToCrumbs(data.itemClassName, data.itemClassId, 2);
        }
        // level 3 item adding to crum
        if (data.subItemClassName && data.subItemClassId) {
          this.addItemToCrumbs(data.subItemClassName, data.subItemClassId, 3);
        }
        // if either level 2 or level 3, 4 itemclass clicked from home page it will make search null if there.
        if (
          data.subItemClassId ||
          data.itemClassId ||
          data.subItemLevel4ClassId
        ) {
          this.navbarService.filterItemProduct = null;
          this.where["ItemItemClassId"] = data.subItemLevel4ClassId
          ? data.subItemLevel4ClassId
          : this.subItemClassId
          ? this.subItemClassId
          : this.itemClassId;
        }
        // TODO: have to see for what it is used.
        if (data.itemId) {
          this.where["ItemId"] = data.itemId;
        }
        
        // handling my item lists
        if (data.isMyItemClass) {
          this.myItemClasses = data.myItemClasses;
        }
      }

      this.showFilterItems();
    });
  }

  // setting up level 3 lists.
  async getItemClassLevel3List() {
    if (this.itemClassId) {
      this.itemClassLevel3List = await this.itemClassService.getAllByLevel(
        3,
        this.itemClassId
      );
    } else {
      this.itemClassLevel3List = await this.itemClassService.getAllByLevel(
        3,
        null
      );
    }
  }

  /*
  async loadByPageNo(pageNo) {
    this.lazyLoadEvent.first = (pageNo - 1) * this.lazyLoadEvent.rows;
    this.items = await this.itemService.getAllLL(null, this.lazyLoadEvent); // TODO: AN it should be handled by only one function
    this.paginationData = this.itemService.lastResponseStatus.paginationData;
    await this.setImageUrl();
  }
*/

  async showFilterItems($event?: LazyLoadEvent) {
    this.notEmptyPost = true;

    if ($event) {
      this.lazyLoadEvent = $event;
    } else {
      this.resetLazyLoadEvent();
    }

    const otherData = { Order: this.order };

    this.confirmForItemSearch();
    this.confirmMyItemLists();    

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


    this.isItemClassListsOnSearch();

    // this is where i will handle the lists coming from search
    this.checkAndSetItemClassListOnSearch(this.itemService.lastResponseStatus);

    // this.paginationData = this.itemService.lastResponseStatus.paginationData;

    this.setImageUrl();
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
    if (this.navbarService.filterItemProduct) {
      this.where["SearchString"] = this.navbarService.filterItemProduct;
    }
  }

  confirmMyItemLists() {
    if (this.myItemClasses && this.myItemClasses.length > 0 && !this.navbarService.filterItemProduct) {
      if (this.currentMyItemClass) {
        this.where["SearchString"] = this.currentMyItemClass;
      } else {
        this.currentMyItemClass = this.myItemClasses[0]["ItemClassName"];
        this.where["SearchString"] = this.currentMyItemClass;
      }
    }
  }

  isItemClassListsOnSearch() {
    if (this.navbarService.filterItemProduct || this.currentMyItemClass) {
      this.isShowItemClassListsOnSearch = false;
    }
  }

  filterByItemClass($event) {
    if ($event) {
      this.removeFilterByFilterType("ItemClass");
      this.filters.push($event);
      this.filtersWithDescription.push($event.description);
      if ($event.value) {
        this.where["ItemItemClassId"] = $event.value;
      } else {
        this.currentMyItemClass = $event.label;
        if($event.label == "All") {
          this.where["ItemItemClassId"] = null;
        } else {
          this.where["SearchString"] = this.currentMyItemClass;
        } 
      }
      this.currentSelectedCategory = $event.label;
      this.addItemToCrumbs($event.label, $event.value, $event.itemClassLevel);
      this.showFilterItems();
    }
  }

  filterByMyItemClass($event) {
      this.currentMyItemClass = $event;
      this.where["SearchString"] = this.currentMyItemClass;
      this.showFilterItems();
      // this.isShowItemClassListsOnSearch = false; // this is being use have to see if i can eliminte it

  }

  setItemClassFilter(itemClass) {
    this.navbarService.filterItemProduct = null;
    this.isShowItemClassListsOnSearch = false;
    delete this.where["SearchString"];
    let filter: any = {};
    this.crumbs = [];
    // this.addItemToCrumbs(itemClass.label, itemClass.value, 2);
    filter.label = itemClass.label;
    filter.value = itemClass.value;
    filter.filterType = `ItemClass`;
    filter.description = `Category: ${itemClass.label}`;
    this.itemClassId = filter.value;
    this.itemClassName = filter.label;
    filter.itemClassLevel = 2;
    this.getItemClassLevel3List();
    this.filterByItemClass(filter);
  }

  // this function will be used to update list when lists are provide by using product search in the otherdata.
  checkAndSetItemClassListOnSearch(lastResponseStatus: any) {
    if (
      lastResponseStatus &&
      lastResponseStatus["otherdata"] &&
      !this.isShowItemClassListsOnSearch
    ) {
      // delete this.where["SearchString"];
      let itemClassList = [];
      itemClassList.push({
        ItemClassName: "All",
        ClassCount: null,
        // ItemItemClassId: null
      });
      
      // need to improve when time make functions for each
      /*if(this.currentMyItemClass && this.myItemClasses && this.myItemClasses.length > 0) {
        this.itemClassListsOnSearch = [
          ...itemClassList,
          ...this.myItemClasses,
        ];
      } else  {
        this.itemClassListsOnSearch = [
          ...itemClassList,
          ...lastResponseStatus["otherdata"],
        ];
      }*/
      this.itemClassListsOnSearch = [
        ...itemClassList,
        ...lastResponseStatus["otherdata"],
      ];
      this.isShowItemClassListsOnSearch = true;
    }
    // setting the result record string accordingly.
    if (lastResponseStatus && lastResponseStatus["paginationData"]) {
      let selectedItemClass = "";
      if (
        lastResponseStatus["otherdata"] &&
        lastResponseStatus["otherdata"].length == 1
      ) {
        selectedItemClass = `in ${lastResponseStatus["otherdata"][0].ItemClassName}`;
      }
      const searchItemName = this.navbarService.filterItemProduct || this.currentMyItemClass || selectedItemClass;
      this.resultRecordsString = `Showing ${this.items.length} items for "${searchItemName} ".`;
    }
  }

  // price range filter
  filterByPriceRange($event) {
    this.removeFilterByFilterType("Price");
    this.filters.push($event);
    this.filtersWithDescription.push($event.description);
    this.where["ItemCurSale"] = $event.value;
    this.showFilterItems();
  }

  // generic filters config
  unselectFilterItem($event) {
    const index = this.filters.findIndex((item) => item.description == $event);
    this.updateWhereFilter(this.filters[index]);
    this.filters.splice(index, 1);
  }

  resetFilters() {
    this.filters = [];
  }

  removeFilterByFilterType(filterType: string) {
    this.filters.forEach((item, index) => {
      if (item.filterType == filterType) {
        this.filters.splice(index, 1);
        this.filtersWithDescription.splice(index, 1);
      }
    });
  }

  updateWhereFilter(unSelecteditem: any) {
    if (unSelecteditem.filterType == "ItemClass") {
      delete this.where["ItemItemClassId"];
    }
    if (unSelecteditem.filterType == "Price") {
      delete this.where["ItemCurSale"];
    }
    this.showFilterItems();
  }

  getFilteredItems() {
    const filteredItems = this.filters.map((item) => item.description);
    return filteredItems;
  }

  // sorting

  sortByPrice(option: any) {
    this.order = [];
    this.order = ["ItemCurSale", option];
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

  addItemToCrumbs(label: string, id: number, level: number) {
    /*this.removeItemToCrumbs(level);
    // const itemPresentAlready = this.crumbs.find(x => x.id === id.toString());
    // if(!itemPresentAlready){
    this.crumbs.push({
      label: label,
      id: id ? id.toString() : null,
      automationId: level, // refelects to level
      // command: function()  {
      //   this.
      // }
    });
    // }
    */
    this.crumbs = [];
    console.log("level", level);
    console.log("parent", this.itemClassName, this.itemClassId);
    console.log("id", id);
    console.log("list", this.itemClassLevel3List);
    if (level == 2) {
      this.crumbs.push({
        label: label,
        id: id ? id.toString() : this.itemClassId,
        automationId: level,
      });
    }
  }

  removeItemToCrumbs(level: any) {
    // temp solution
    console.log(level);
    if (this.crumbs.length == 0) {
      return;
    }
    if (level == 2) {
      this.crumbs = [];
    } else if (level == 3) {
      if (this.crumbs.length == 2) {
        // this.crumbs.splice(-1,1);
        this.crumbs.pop();
      } else if (this.crumbs.length == 3) {
        this.crumbs.pop();
        this.crumbs.pop();
      }
    }
  }
}
