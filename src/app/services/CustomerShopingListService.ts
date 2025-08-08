
import {map} from 'rxjs/operators';
import { BaseDataService } from "./base.service";
import { Injectable } from "@angular/core";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { environment } from '../../environments/environment';
import { Response } from "../shared/utility/response";
import { CustomerShopingList } from '../shared/models';
import { MyShopingListComponent } from '../pages/favourite-list/my-shoping-list-detail/my-shopping-list-detail.component';


@Injectable({ providedIn: 'root', })
export class CustomerShopingListService extends BaseDataService {

  constructor(http:HttpClient){
    super(http, "CustomerShopingList", environment.serverAPIURL + "/api/CustomerShopingList");
  }

  async addToShopingList(data: any) {

    return await this.http
      .post(environment.serverAPIURL + "/api/CustomerShopingList/insertWithLineItems", data, {
        withCredentials: true
      })
      .pipe(
        map(res => {
          let response = new Response(res);
          if (response && response.result && response.result.length > 0) {
            return this.createInstance(response.result[0]);
          } else {
            return null;
          }
        })
      )
      .toPromise();
  }

  async addToShopingListArray(itemList: CustomerShopingList[]) {
    let data = { CustomerShopingListArray: itemList };

    return await this.http
      .post(environment.serverAPIURL + "/api/CustomerShopingList/addToShopingListArray", data, {
        withCredentials: true
      })
      .pipe(
        map(res => {
          let response = new Response(res);
          if (response && response.result && response.result.length > 0) {
            return this.createInstance(response.result[0]);
          } else {
            return null;
          }
        })
      )
      .toPromise();
  }

  async getCustomerShopingList() {
    return await this.http
      .post(environment.serverAPIURL + "/api/CustomerShopingList/getCustomerShopingList", {
        withCredentials: true
      })
      .pipe(
        map(res => {
          let response = new Response(res);
          let modelList: CustomerShopingList[] = [];
          if (response && response.result && response.result.length > 0) {
            if (response && response.result) {
               response.result.forEach(element => {
                  modelList.push(this.createInstance(element));
               });
            }

            //const favouriteItems = this.createInstance(response.result[0]);
            //return favouriteItems;
          } else {
            return null;
          };
          return modelList;
        })
      )
      .toPromise();
  }


  async clearShopingList() {
    return await this.http
    .post(environment.serverAPIURL + "/api/CustomerShopingList/clearShopingList", {
      withCredentials: true
    })
    .pipe(
      map(res => {
        let response = new Response(res);
        let modelList: CustomerShopingList[] = [];
        if (response && response.result && response.result.length > 0) {
          if (response && response.result) {
             response.result.forEach(element => {
                modelList.push(this.createInstance(element));
             });
          }

          //const favouriteItems = this.createInstance(response.result[0]);
          //return favouriteItems;
        } else {
          return null;
        };
        return modelList;
      })
    )
    .toPromise();
  }


  currentShopingList = new CustomerShopingList();
  getCurrentShoppingList(): CustomerShopingList {
    return this.currentShopingList;
  }
  
  setCurrentShopingList(item: CustomerShopingList) {
    this.currentShopingList = item;
  }


}
