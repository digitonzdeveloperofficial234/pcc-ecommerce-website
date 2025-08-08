import {
  Component,
  OnInit,
  ViewEncapsulation,
  EventEmitter,
  Input,
} from "@angular/core";
import { Router } from "@angular/router";
import { CommonData } from "src/app/services/CommonData.service";
import { BasePageComponent } from "src/app/shared/base.page.component";
import { NavbarService } from "../../nav-bar/nav-bar.service";
import {
  CustomerShopingListDetail,
  Customer,
  CustomerShopingList,
} from "src/app/shared/models";
import { CustomerShopingListService } from "src/app/services";

@Component({
  selector: "my-shopping-list-detail",
  templateUrl: "./my-shopping-list-detail.component.html",
  styleUrls: ["./my-shopping-list-detail.component.scss"],
  encapsulation: ViewEncapsulation.None,
})
export class MyShopingListComponent extends BasePageComponent
  implements OnInit {
  customerShopingListDetails: CustomerShopingListDetail[] = [];
  totalItems = 7;
  isViewShopingDetailList = true;
  isAddShopingDetailList = false;
  customer: Customer;

  myShopingList: CustomerShopingList[] = [];

  constructor(
    private router: Router,
    protected customerShopingListService: CustomerShopingListService,
    protected navbarService: NavbarService,
    protected customerShopingListDetailService: CustomerShopingListService
  ) {
    super();
  }
  async ngOnInit() {
    this.navbarService.filterItemProduct = null;
    this.setItemInputList();
    this.customer = CommonData.getCurrentCustomer();
    this.loadLists();
  }

  async loadLists() {
    this.myShopingList = await this.customerShopingListService.getAll();
  }

  setItemInputList() {
    this.customerShopingListDetails = [];
    for (let i = 0; i < 6; i++) {
      this.insertItem();
    }
  }

  async filterItems() {
    // if ItemName is in with commas,
    const itemClasses = this.customerShopingListDetails.filter(
      (item) => item.CustomerShopingListDetailItem != null
    );
    const shopinListItem = new CustomerShopingList();
    shopinListItem.CustomerShopingListCustomerId = this.customer.CustomerId;
    shopinListItem.Detail = itemClasses;
    this.customerShopingListService.setCurrentShopingList(shopinListItem);
    this.router.navigateByUrl("/checkout-sl")
    /*let response = await this.customerShopingListService.addToShopingList(
      shopinListItem
    );
    if (response) {
      this.messageService.add({
        key: "shoping",
        severity: "success",
        summary: "Success!",
        detail: "Order is placed we will contact you shortly!.",
      });
      this.setItemInputList();
    } else {
      this.messageService.add({
        key: "shoping",
        severity: "error",
        summary: "Error!",
        detail: "Order is not placed!.",
      });
    }*/
  }

  incrementItemCount(index) {
    if (index >= 5 || index >= this.customerShopingListDetails.length - 1) {
      this.insertItem();
    }
  }

  insertItem() {
    this.customerShopingListDetails.push(new CustomerShopingListDetail());
  }

  async clearList() {
    this.customerShopingListDetails = [];
    this.setItemInputList();
  }

  setFocusToNextControl(i) {
    document.getElementById(`input${i + 1}`).focus();
  }

  toggle(type: "add" | "view") {
    if (type == "add") {
      this.isAddShopingDetailList = true;
      this.isViewShopingDetailList = false;
    } else if (type == "view") {
      this.isAddShopingDetailList = false;
      this.isViewShopingDetailList = true;
    }
  }

  async removeItem(customerShopItem: CustomerShopingList) {
    let index = this.myShopingList.findIndex(
      (x) => x.CustomerShopingListId == customerShopItem.CustomerShopingListId
    );
    let deleteResult = await this.customerShopingListService.delete(
      this.myShopingList[index]
    );
    this.myShopingList.splice(index, 1);
    //CommonData.setCurrentFavItemList(this.myFavList);
  }

   displayShoppingItemForm = false;
   shopingDetailItem = '';
   displayShoppingList: CustomerShopingListDetail[];
  async viewShopItemDetail(shoppingItem: CustomerShopingList) {
    const response = await this.customerShopingListService.getById(
      shoppingItem.CustomerShopingListId
    );
    if (response) {
      // this.shopingDetailItem = this.combineAllShoppingListDetailItems(response.Detail);
      this.displayShoppingList = response.Detail;
      this.displayShoppingItemForm = true;
    }
  }

  combineAllShoppingListDetailItems(shopingDetailItems: CustomerShopingListDetail[]) {
     let itemText = ''; 
     shopingDetailItems.forEach(x => {
        itemText += `${x.CustomerShopingListDetailItem} , `;
     });
     return itemText;
  }

  getPlaceHolder(i){
    //console.log(i);
    if(this.customerShopingListDetails && this.customerShopingListDetails.length && this.customerShopingListDetails[0].CustomerShopingListDetailItem){
      return "";
    }

    if(i == 0){
      return "e.g"
    }
    if(i == 1){
       return "Atta 10 KG"
     }
     if(i == 2){
       return "Apple Jam Small 1"
     }


    // if(i == 2){
    //   return "e.g Oil 3 Ltr"
    // }
    
    return ""

  }


}
