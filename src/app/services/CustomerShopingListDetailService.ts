
import {map} from 'rxjs/operators';
import { BaseDataService } from "./base.service";
import { Injectable } from "@angular/core";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { environment } from '../../environments/environment';
import { Response } from "../shared/utility/response";
import { CustomerShopingListDetail } from '../shared/models';


@Injectable({ providedIn: 'root', })
export class CustomerShopingListDetailService extends BaseDataService {

  constructor(http:HttpClient){
    super(http, "CustomerShopingListDetail", environment.serverAPIURL + "/api/CustomerShopingListDetail");
  }

  async addToShoppingListDetail(itemId: any) {
    let data = { CustomerShopingListDetailItemId: itemId };

    return await this.http
      .post(environment.serverAPIURL + "/api/CustomerShopingListDetail/addToShoppingListDetail", data, {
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

  async addToShoppingListDetailArray(itemList: CustomerShopingListDetail[]) {
    let data = { CustomerShopingListDetailArray: itemList };

    return await this.http
      .post(environment.serverAPIURL + "/api/CustomerShopingListDetail/addToShoppingListDetailArray", data, {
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

  async getCustomerShopingListDetail() {
    return await this.http
      .post(environment.serverAPIURL + "/api/CustomerShopingListDetail/getCustomerShopingListDetail", {
        withCredentials: true
      })
      .pipe(
        map(res => {
          let response = new Response(res);
          let modelList: CustomerShopingListDetail[] = [];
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


  async clearShoppingListDetail() {
    return await this.http
    .post(environment.serverAPIURL + "/api/CustomerShopingListDetail/clearShoppingListDetail", {
      withCredentials: true
    })
    .pipe(
      map(res => {
        let response = new Response(res);
        let modelList: CustomerShopingListDetail[] = [];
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


}
