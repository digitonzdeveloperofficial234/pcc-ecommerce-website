// import {
//   Component,
//   OnInit,
//   ViewEncapsulation,
//   ElementRef,
// } from "@angular/core";
// import { ItemService } from "src/app/services/ItemService";
// import { SelectItem, LazyLoadEvent, MenuItem } from 'primeng/api';
// import { environment } from "src/environments/environment";
// import { CommonData } from "src/app/services/CommonData.service";
// import { PaginationData } from "src/app/shared/utility/response";
// import {
//   ItemClassService,
//   CartService,
//   CartDetailService,
// } from "src/app/services";
// import { AppInjector } from "src/app/app.module";
// import {
//   ActivatedRouteSnapshot,
//   Router,
//   ActivatedRoute,
// } from "@angular/router";
// import { BasePageComponent } from "src/app/shared/base.page.component";
// import { ItemClass, Item, CartDetail } from "src/app/shared/models";
// import { NavbarService } from "../nav-bar/nav-bar.service";
// import { Subscription } from "rxjs";

// export interface Filters {
//   label: string;
//   value: any;
//   filterType: string;
//   description?: string;
//   itemClassLevel?: number;
// }

// @Component({
//   selector: "shop",
//   templateUrl: "./shop.component.html",
//   styleUrls: ["./shop.component.scss"],
//   encapsulation: ViewEncapsulation.None,
//   host: {
//     "(document:click)": "onShopClick($event)",
//   },
// })
// export class ShopComponent extends BasePageComponent implements OnInit {
//   notscrolly = false;
//   notEmptyPost = true;

//   filters: Filters[] = [];
//   filter: Filters;
//   filtersWithDescription: any[] = [];
//   items: any;

//   sortList: SelectItem[] = [];
//   selectedFilter: any = null;
//   serverPath = environment.serverAPIURL;
//   token = "";
//   where = {};
//   order = [];

//   lazyLoadEvent: LazyLoadEvent;
//   paginationData: PaginationData;

//   itemClassService: ItemClassService;
//   itemClassLevel2List: SelectItem[];
//   limitedItemClassLevel2List: SelectItem[] = [];
//   itemClassLevel3List: SelectItem[] = [];
//   itemClassId: any;
//   itemClassName: any;
//   subItemClassId: any;
//   currentSelectedCategory: string = null;
//   itemClassListsOnSearch: any[] = [];
//   isShowItemClassListsOnSearch: boolean = false;
//   searchSubscription: Subscription;
//   searchResultText = "";

//   resultRecordsString = null; // result string after searching
//   totalRecords = null; // result string after searching
//   fetchRecords = null; // result string after searching
//   categories: SelectItem[];
//   colors = [
//     { label: "Red", value: "red" },
//     { label: "Blue", value: "blue" },
//     { label: "Green", value: "green" },
//   ];
//   checkItems = [
//     { label: "Nike", value: "Nike" },
//     { label: "Adidas", value: "Adidas" },
//     { label: "CA", value: "CA" },
//   ];

//   crumbs: MenuItem[];
//   home: MenuItem;

//   myItemClasses: any[];
//   currentMyItemClass = null; // this will be used to work properly on geting more lists if scrol down.
//   checked = false;
//   selectedSearchCategory = null;
//   showMegaMenu = false;

//   // searching
//   searchText = '';

//   constructor(
//     private itemService: ItemService,
//     private route: ActivatedRoute,
//     public cartService: CartService,
//     private navbarService: NavbarService,
//     private router: Router,
//     public cartDetailService: CartDetailService,
//     private _shopMenu: ElementRef
//   ) {
//     super();
//     this.itemClassService = AppInjector.get(ItemClassService);
//   }

//   async ngOnInit() {
//     this.token = CommonData.getCurrentToken();
//     this.searchText = this.navbarService.filterItemProduct;
//     this.navbarService.filterItemProduct = null;
//     this.currentMyItemClass = null;
//     this.myItemClasses = [];
//     this.sortList = [];
//     this.sortList = [
//       { label: "Price low to high", value: "asc" },
//       { label: "Price high to low", value: "desc" },
//     ];

//     this.lazyLoadEvent = new Object();
//     this.resetLazyLoadEvent();

//     this.crumbs = [];
//     this.home = { icon: "pi pi-home", routerLink: "/home" };

//     this.itemClassLevel3List = [];
//     this.setItemClassLevel3ListFromRoute();
//     this.loadLists();

//     this.subscribe();
//     this.getCustomerCart();
//   }

//   subscribe() {
//     this.searchSubscription = this.navbarService.onSearch.subscribe((val) => {
//       if (val) {
//         this.isShowItemClassListsOnSearch = false;
//         delete this.where["ItemItemClassId"];
//         this.filtersWithDescription = [];
//         this.currentMyItemClass = null;
//         this.myItemClasses = [];
//         this.showFilterItems();
//       }
//     });
//   }

//   getSortList() {
//     this.sortList = [
//       { label: "Price low to high", value: "asc" },
//       { label: "Price high to low", value: "desc" },
//     ];
//     return [
//       { label: "Price low to high", value: "asc" },
//       { label: "Price high to low", value: "desc" },
//     ];
//   }

//   async loadLists() {
//     this.getItemClassLevel2List();
//   }

//   async getItemClassLevel2List() {
//     if (!this.itemClassId && !this.subItemClassId) {
//       this.itemClassLevel2List = await this.itemClassService.getAllByLevel(
//         2,
//         1
//       );
//       if (!this.itemClassId && this.itemClassLevel2List.length > 0) {
//         const itemClass = this.itemClassLevel2List[0];
//         this.itemClassId = itemClass["ItemClassId"];
//         this.itemClassName = itemClass["ItemClassName"];
//         this.currentSelectedCategory = itemClass["ItemClassName"]; // for showing the current selected category
//         this.getItemClassLevel3List();

//         this.addItemToCrumbs(itemClass["ItemClassId"]);
//       }
//     }
//   }

//   // anything from send from route will be handled here in this function.
//   setItemClassLevel3ListFromRoute() {
//     this.route.data.subscribe((data) => {
//       if (data) {
//         // level 2
//         if (data.itemClassId) {
//           this.itemClassId = data.itemClassId;
//           this.getItemClassLevel3List();
//         }
//         // level 3
//         if (data.subItemClassId) {
//           this.subItemClassId = data.subItemClassId;
//           this.getItemClassLevel4List();
//         }
//         // level 4
//         if (data.subItemLevel4ClassId) {
//           this.subItemClassId = data.subItemLevel4ClassId;
//         }

//         // current itemclass of any level string showing the current name
//         if (data.subItemLevel4ClassName) {
//           this.currentSelectedCategory = data.subItemLevel4ClassName;
//         } else if (data.subItemClassName) {
//           this.currentSelectedCategory = data.subItemClassName;
//         } else if (data.itemClassName) {
//           this.currentSelectedCategory = data.itemClassName;
//         }

//         if (data.itemClassName) {
//           this.itemClassName = data.itemClassName;
//         }

//         /* // level 2 item adding to crum
//         if (data.itemClassName && data.itemClassId) {
//           this.addItemToCrumbs(data.itemClassId);
//         }
//         // level 3 item adding to crum
//         if (data.subItemClassName && data.subItemClassId) {
//           this.addItemToCrumbs(data.subItemClassId);
//         }*/
//         // if either level 2 or level 3, 4 itemclass clicked from home page it will make search null if there.
//         if (
//           data.subItemClassId ||
//           data.itemClassId ||
//           data.subItemLevel4ClassId
//         ) {
//           this.searchText = null;
//           if (data.itemClassId) {
//             this.where["ItemItemClassId"] = data.itemClassId;
//           } else if (data.subItemClassId) {
//             this.where["ItemItemClassId"] = data.subItemClassId;
//           } else if (data.subItemLevel4ClassId) {
//             this.where["ItemItemClassId"] = data.subItemLevel4ClassId;
//           }

//           /*this.where["ItemItemClassId"] = data.subItemLevel4ClassId
//           ? data.subItemLevel4ClassId
//           : this.subItemClassId
//           ? this.subItemClassId
//           : this.itemClassId;*/
//         }
//         // TODO: have to see for what it is used.
//         if (data.itemId) {
//           this.where["ItemId"] = data.itemId;
//         }

//         // handling my item lists
//         if (data.isMyItemClass) {
//           this.myItemClasses = data.myItemClasses;
//         }
//         // else {
//         //   this.myItemClasses = CommonData.getCurrentMyItemList() || [];
//         // }
//       }

//       this.showFilterItems();
//     });
//   }

//   // setting up level 3 lists.
//   async getItemClassLevel3List() {
//     let itemClassList = [];
//     let itemClassObject: ItemClass = new ItemClass();
//     itemClassObject.ItemClassName = "All";
//     itemClassObject.label = "All";
//     itemClassObject.value = this.itemClassId;
//     itemClassObject.ItemClassId = this.itemClassId;
//     itemClassList.push(itemClassObject);
//     if (this.itemClassId) {
//       this.itemClassLevel3List = await this.itemClassService.getAllByLevel(
//         3,
//         this.itemClassId
//       );
//       this.addItemToCrumbs(this.itemClassId);
//     } else if (!this.subItemClassId) {
//       this.itemClassLevel3List = await this.itemClassService.getAllByLevel(
//         3,
//         null
//       );
//     }

//     itemClassList.push({
//       ItemClassName: "All44",
//       ClassCount: this.totalRecords,
//       // ItemItemClassId: null
//     });

//     this.itemClassLevel3List = [...itemClassList, ...this.itemClassLevel3List];
    
//   }

//   // setting up level 4 list
//   async getItemClassLevel4List() {
//     if (this.subItemClassId) {
//       this.itemClassLevel3List = await this.itemClassService.getAllByLevel(
//         4,
//         this.subItemClassId
//       );
//       this.addItemToCrumbs(this.subItemClassId);
//     } /*else {
//       this.itemClassLevel3List = await this.itemClassService.getAllByLevel(
//         4,
//         null
//       );
//     }*/
//   }

//   /*
//   async loadByPageNo(pageNo) {
//     this.lazyLoadEvent.first = (pageNo - 1) * this.lazyLoadEvent.rows;
//     this.items = await this.itemService.getAllLL(null, this.lazyLoadEvent); // TODO: AN it should be handled by only one function
//     this.paginationData = this.itemService.lastResponseStatus.paginationData;
//     await this.setImageUrl();
//   }
// */

//   async showFilterItems($event?: LazyLoadEvent) {
//     this.notEmptyPost = true;

//     if ($event) {
//       this.lazyLoadEvent = $event;
//     } else {
//       this.resetLazyLoadEvent();
//     }

//     const otherData = { Order: this.order };

//     this.confirmForItemSearch();
//     this.confirmMyItemLists();
//     this.setItemsToCrumb();

//     const tempItems = await this.itemService.getAllLLCustomer(
//       this.where,
//       this.lazyLoadEvent,
//       otherData
//     );

//     if ($event) {
//       if (tempItems) {
//         if (this.items) {
//           this.items = this.items.concat(tempItems);
//         } else {
//           this.items = tempItems;
//         }
//       } else {
//         this.items = this.items || [];
//       }
//     } else {
//       this.items = tempItems;
//     }

//     this.notscrolly = true;
//     this.notEmptyPost = false;

//     this.isItemClassListsOnSearch();

//     // this is where i will handle the lists coming from search
//     this.checkAndSetItemClassListOnSearch(this.itemService.lastResponseStatus);

//     // this.paginationData = this.itemService.lastResponseStatus.paginationData;

//     this.setImageUrl();

//     // temp for favorite
//     // this.setFavourite();
    
//     // TODO should be remove after the search click
//     // if(this.searchText) {
//     //   this.searchText = null;
//     // }
//   }

//   setImageUrl() {
//     this.items.map((item) => {
//       item["newImageUrl"] =
//         item.ItemImages && item.ItemImages.length > 0
//           ? this.serverPath +
//             item.ItemImages[0].ItemImageFileName +
//             "?token=" +
//             this.token
//           : "assets/images/item-default.jpeg";
//       return item;
//     });
//   }

//   /*setFavourite() {
//     let myFavouriteList = CommonData.getCurrentFavItemList();
//     this.items.map((item) => {
//       let isInFavouriteList = myFavouriteList.find(
//         (x) => x.CustomerFavouriteItemId == item.ItemId
//       );
//       item["isFavourite"] = isInFavouriteList ? isInFavouriteList : false;
//       return item;
//     });
//   }*/

//   confirmForItemSearch() {
//     if (this.searchText) {
//       this.where["SearchString"] = this.searchText;
//     }
//   }

//   setItemsToCrumb() {
//     if (this.where["ItemItemClassId"]) {
//       this.addItemToCrumbs(this.where["ItemItemClassId"]);
//     }
//   }

//   confirmMyItemLists() {
//     if (
//       this.myItemClasses &&
//       this.myItemClasses.length > 0 &&
//       !this.searchText &&
//       !this.isFilterById
//     ) {
//       if (this.currentMyItemClass) {
//         this.where["SearchString"] = this.currentMyItemClass;
//       } else {
//         this.currentMyItemClass = this.myItemClasses[0]["ItemClassName"];
//         this.where["SearchString"] = this.currentMyItemClass;
//       }
//     }
//   }

//   isItemClassListsOnSearch() {
//     if (this.searchText || this.currentMyItemClass) {
//       this.isShowItemClassListsOnSearch = false;
//     }
//   }

//   filterByItemClass($event) {
//     if ($event) {
//       this.removeFilterByFilterType("ItemClass");
//       this.filters.push($event);
//       this.filtersWithDescription.push($event.description);
//       if ($event.value) {
//         this.where["ItemItemClassId"] = $event.value;
//       } else {
//         this.currentMyItemClass = $event.label;
//         if ($event.label == "All11") {
//           this.where["ItemItemClassId"] = null;
//         } else {
//           this.where["SearchString"] = this.currentMyItemClass;
//         }
//       }
//       this.currentSelectedCategory = $event.label;
//       /* this.addItemToCrumbs($event.value); */
//       this.showFilterItems();
//     }
//   }

//   isFilterById = false;

//   filterByItemClassId($event) {
//     this.isFilterById = true;
//     this.where["ItemItemClassId"] = $event;
//     this.showFilterItems();
//   }

//   filterByMyItemClass($event) {
//     this.isFilterById = false;
//     this.currentMyItemClass = $event;
//     delete this.where["ItemItemClassId"];
//     this.where["SearchString"] = this.currentMyItemClass;
//     this.showFilterItems();
//     // this.isShowItemClassListsOnSearch = false; // this is being use have to see if i can eliminte it
//   }

//   /*setItemClassFilter(itemClass) {
//     this.searchText = null;
//     this.isShowItemClassListsOnSearch = false;
//     delete this.where["SearchString"];
//     let filter: any = {};
//     this.crumbs = [];
//     // this.addItemToCrumbs(itemClass.label, itemClass.value, 2);
//     filter.label = itemClass.label;
//     filter.value = itemClass.value;
//     filter.filterType = `ItemClass`;
//     filter.description = `Category: ${itemClass.label}`;
//     this.itemClassId = filter.value;
//     this.itemClassName = filter.label;
//     filter.itemClassLevel = 2;
//     this.getItemClassLevel3List();
//     this.filterByItemClass(filter);
//   }*/

//   // this function will be used to update list when lists are provide by using product search in the otherdata.
//   checkAndSetItemClassListOnSearch(lastResponseStatus: any) {
//     // setting the result record string accordingly.
//     if (lastResponseStatus && lastResponseStatus["paginationData"]) {
//       this.totalRecords = lastResponseStatus["paginationData"].totalRecords;
//       let selectedItemClass = "";
//       if (
//         lastResponseStatus["otherdata"] &&
//         lastResponseStatus["otherdata"].length == 1
//       ) {
//         selectedItemClass = `in ${lastResponseStatus["otherdata"][0].ItemClassName}`;
//       }
//       const searchItemName =
//         this.searchText ||
//         this.currentMyItemClass ||
//         selectedItemClass;

//       if(searchItemName){
//         this.resultRecordsString = `Showing results for "${searchItemName} "`;
//       }else{
//         this.resultRecordsString = null;
//       }
      
//     }


//     if (
//       lastResponseStatus &&
//       lastResponseStatus["otherdata"] &&
//       !this.isShowItemClassListsOnSearch
//     ) {
//       // delete this.where["SearchString"];
//       let itemClassList = [];
//       //console.log(this.totalRecords);
//       itemClassList.push({
//         ItemClassName: "All",
//         ClassCount: this.totalRecords,
//         // ItemItemClassId: null
//       });

//       // need to improve when time make functions for each
//       /*if(this.currentMyItemClass && this.myItemClasses && this.myItemClasses.length > 0) {
//         this.itemClassListsOnSearch = [
//           ...itemClassList,
//           ...this.myItemClasses,
//         ];
//       } else  {
//         this.itemClassListsOnSearch = [
//           ...itemClassList,
//           ...lastResponseStatus["otherdata"],
//         ];
//       }*/
//       this.itemClassListsOnSearch = [
//         ...itemClassList,
//         ...lastResponseStatus["otherdata"],
//       ];

//       this.itemClassListsOnSearch.forEach((item) => {
//         item["value"] = item.ItemItemClassId;
//         item["label"] = item.ItemClassName;
//         return item;
//       });

//       // this.categories = this.itemClassListsOnSearch.map(x => ({value: x.ItemItemClassId, label: x.ItemClassName}));
//       // console.log(this.categories);
//       // console.log(this.itemClassListsOnSearch);
//       this.isShowItemClassListsOnSearch = true;
//     }
//   }

//   // price range filter
//   filterByPriceRange($event) {
//     this.removeFilterByFilterType("Price");
//     this.filters.push($event);
//     this.filtersWithDescription.push($event.description);
//     this.where["ItemCurSale"] = $event.value;
//     this.showFilterItems();
//   }

//   // generic filters config
//   unselectFilterItem($event) {
//     const index = this.filters.findIndex((item) => item.description == $event);
//     this.updateWhereFilter(this.filters[index]);
//     this.filters.splice(index, 1);
//   }

//   resetFilters() {
//     this.filters = [];
//   }

//   removeFilterByFilterType(filterType: string) {
//     this.filters.forEach((item, index) => {
//       if (item.filterType == filterType) {
//         this.filters.splice(index, 1);
//         this.filtersWithDescription.splice(index, 1);
//       }
//     });
//   }

//   updateWhereFilter(unSelecteditem: any) {
//     if (unSelecteditem.filterType == "ItemClass") {
//       delete this.where["ItemItemClassId"];
//     }
//     if (unSelecteditem.filterType == "Price") {
//       delete this.where["ItemCurSale"];
//     }
//     this.showFilterItems();
//   }

//   getFilteredItems() {
//     const filteredItems = this.filters.map((item) => item.description);
//     return filteredItems;
//   }

//   // sorting

//   sortByPrice(option: any) {
//     this.order = [];
//     this.order = ["ItemCurSale", option];
//     this.showFilterItems();
//   }

//   // generic settings

//   isItemInCart(item: Item) {
//     return this.cartService.cartDetailList.find(
//       (x) => x.CartDetailItemId == item.ItemId
//     );
//   }

//   onScroll() {
//     if (this.notscrolly && !this.notEmptyPost) {
//       // this.spinner.show();
//       this.notscrolly = false;
//       this.lazyLoadEvent.first = this.items.length;
//       if (this.items.length >= this.lazyLoadEvent.rows) {
//         this.showFilterItems(this.lazyLoadEvent);
//       }
//     }
//   }

//   resetLazyLoadEvent() {
//     this.lazyLoadEvent.first = 0;
//     this.lazyLoadEvent.rows = 12;
//   }

//   addItemToCrumbs(id: number) {
//     this.crumbs = [];
//     let level2Item = null;
//     let level3item = null;

//     if (this.itemClassLevel3List && this.itemClassLevel3List.length > 0) {
//       level3item = this.itemClassLevel3List.find((x) => x.value == id);
//       if (
//         level3item &&
//         level3item["ItemClassLevel"] == 3 &&
//         level3item["ItemClassParentId"]
//       ) {
//         const level2Id = level3item["ItemClassParentId"];
//         if (this.itemClassLevel2List) {
//           level2Item = this.itemClassLevel2List.find((x) => x.value == level2Id);
//         }
//         if (level2Item) {
//           this.crumbs.push({
//             label: level2Item["ItemClassName"],
//             id: level2Id ? level2Id.toString() : null,
//             command: function () {
//               this.filterByItemClassId(level2Id);
//             },
//           });
  
//           this.crumbs.push({
//             label: level3item["ItemClassName"],
//             id: id ? id.toString() : null,
//             command: function () {
//               this.filterByItemClassId(id);
//             },
//           });
//         }
//         return;
//       }
//     }

//     if (this.itemClassLevel2List && this.itemClassLevel2List.length > 0) {
//       level2Item = this.itemClassLevel2List.find((x) => x.value == id);
//       if (level2Item) {
//         this.crumbs.push({
//           label: level2Item["ItemClassName"],
//           id: id ? id.toString() : null,
//           command: function () {
//             this.filterByItemClassId(id);
//           },
//         });
//       }
//     }
//   }

//   // checkout cart component things

//   async getCustomerCart() {
//     const customer = CommonData.getCurrentCustomer();
//     this.cartService.getCustomerCart(customer);
//     this.navbarService.setCartItemsTotal(
//       this.cartService.getCartDetailItemsTotal()
//     );
//     // this.setImageUrl();
//   }

//   checkout() {
//     this.router.navigate(["/checkout"]);
//   }

//   async removeCartDetailItem(cartDetailItem: CartDetail) {
//     const response = await this.cartDetailService.delete(cartDetailItem);
//     if (response.length > 0) {
//       this.cartService.cartDetailList = this.cartService.cartDetailList.filter(
//         (item) => cartDetailItem.CartDetailId !== item.CartDetailId
//       );
//       this.navbarService.setCartItemsTotal(
//         this.cartService.cartDetailList.length
//       );
//       this.messageService.add({
//         key: "apptst",
//         severity: "success",
//         summary: "Deleted",
//         detail: "Item removed from cart.",
//       });
//     } else {
//       this.messageService.add({
//         key: "apptst",
//         severity: "error",
//         summary: "Error",
//         detail: "Something went wrong kindle contact technical support.",
//       });
//     }
//   }

//   getTotalAmount() {
//     let grandTotal = 0;
//     if (
//       this.cartService.cartDetailList &&
//       this.cartService.cartDetailList.length > 0
//     ) {
//       this.cartService.cartDetailList.forEach((Item) => {
//         const subTotal = Item.CartDetailUnitCost * Item.CartDetailQTY;
//         grandTotal = grandTotal + subTotal;
//       });
//     }
//     return grandTotal;
//   }

//   CartDetailShippingCost() {
//     return this.cartService.cart.CartShippingTotal || 0;
//   }

//   decrementQty(cartDetail: CartDetail) {
//     if (
//       cartDetail &&
//       cartDetail.CartDetailQTY &&
//       cartDetail.CartDetailQTY > 1
//     ) {
//       cartDetail.CartDetailQTY = cartDetail.CartDetailQTY - 1;
//       this.updateCustomerCart(cartDetail);
//     }
//   }

//   incrementQty(cartDetail: CartDetail) {
//     if (cartDetail && cartDetail.CartDetailQTY) {
//       cartDetail.CartDetailQTY = cartDetail.CartDetailQTY + 1;
//       this.updateCustomerCart(cartDetail);
//     }
//   }

//   async updateCustomerCart(cartDetailItem: CartDetail) {
//     const data = await this.cartService.UdateLineItemQty(cartDetailItem);
//     if (!data) {
//       this.messageService.add({
//         key: "cart",
//         severity: "error",
//         summary: "Error",
//         detail: "Error in updating cart!.",
//       });
//     }
//   }

//   onShopClick(event) {
//     if (!this._shopMenu.nativeElement.contains(event.target)) {
//       this.showMegaMenu = false;
//     }
//     // or some similar check
//   }

//   isAnyItemInCart() {
//     //console.log(this.cartService.cart && this.cartService.cartDetailList && this.cartService.cartDetailList.length);
//     return (
//       this.cartService.cart &&
//       this.cartService.cartDetailList &&
//       this.cartService.cartDetailList.length
//     );
//   }
// }
