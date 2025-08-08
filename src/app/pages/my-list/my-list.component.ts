import { Component, OnInit, ViewEncapsulation, EventEmitter, Input } from '@angular/core';
import { SystemUser, Customer, CustomerSearchList } from 'src/app/shared/models';
import { Router } from '@angular/router';
import { CustomerService, CustomerSearchListService } from 'src/app/services';
import { CommonData } from 'src/app/services/CommonData.service';
import { BasePageComponent } from 'src/app/shared/base.page.component';
import { NavbarService } from '../nav-bar/nav-bar.service';

@Component({
  selector: 'my-list',
  templateUrl: './my-list.component.html',
  styleUrls: ['./my-list.component.scss'],
   encapsulation: ViewEncapsulation.None
})
export class MyListComponent extends BasePageComponent implements OnInit {
   customerSearchLists: CustomerSearchList[] = [];
   totalItems = 7;
   field = 'hello world';
   
   constructor(private router: Router,
      protected customerSearchListService:CustomerSearchListService,
      protected navbarService: NavbarService,

      ) {
      super();
    }

    token:string;
    currentUser:Customer;
   async ngOnInit() { 
      this.token = CommonData.getCurrentToken();
      this.currentUser = CommonData.getCurrentCustomer();
      if(!this.token || !this.currentUser){
         this.router.navigateByUrl("/login");
      }
      this.navbarService.filterItemProduct = null;
      this.setItemInputList();
      if (this.navbarService.getLoginOpitonStatus()) {
         const lists:CustomerSearchList[] = await this.customerSearchListService.getCustomerSearchList();
         if (lists && lists.length > 0) {
            this.customerSearchLists = lists;
            this.insertItem();
         }
      }
   }

   setItemInputList() {
      this.customerSearchLists = [];
      for(let i=0; i < 6 ; i++) {
         this.insertItem();
      }
   }

   async filterItems() {
      // if ItemName is in with commas, 
      const itemClasses = this.customerSearchLists.filter(item => item.CustomerSearchListString != null);
      let savedList = await this.customerSearchListService.addToSearchListArray(itemClasses);
      let comaFreeList = [];

      if(itemClasses && itemClasses.length > 0) {
         itemClasses.map(x => {
            const tempList =  x.CustomerSearchListString.split(',');
            if (tempList && tempList.length > 0) {
               comaFreeList.concat(tempList);
               comaFreeList = [...comaFreeList, ...tempList];
            } else {
               comaFreeList.push(x.CustomerSearchListString)
            }
            return x;
         });
         let newList = [];
         comaFreeList.map(x => {
            newList.push({ItemClassName: x});
         });
         this.onItemClassSearch(newList);
      }
   }

   onItemClassSearch(ItemClasses) {
      //CommonData.setCurrentMyItemList(ItemClasses)

      let route = this.router.config.find(r => r.path === 'shop/my-item-list');
      route.data = { isMyItemClass: true, myItemClasses: ItemClasses };
      this.router.navigateByUrl("/shop/my-item-list");
    }

    incrementItemCount(index) {
      if (index >= 5 || index >= this.customerSearchLists.length - 1 ) {
         this.insertItem();   
      }
    }

    insertItem() {
      this.customerSearchLists.push(new CustomerSearchList() );
    }

    async clearList() {
       let response = await this.customerSearchListService.clearSearchList()
       this.customerSearchLists = [];
       this.setItemInputList();

    }

    setFocusToNextControl(i) {
       document.getElementById(`input${i+1}`).focus();
    }

    getPlaceHolder(i){

      if(this.customerSearchLists && this.customerSearchLists.length && this.customerSearchLists[0].CustomerSearchListString){
         console.log(this.customerSearchLists)
         return "";
      }

      if(i == 0){
        return "e.g"
      }
      if(i == 1){
         return "Atta"
       }
       if(i == 2){
         return "Apple Jam"
       }
        
  
      // if(i == 2){
      //   return "e.g Oil 3 Ltr"
      // }
      
      return ""
 
    }

  
}
