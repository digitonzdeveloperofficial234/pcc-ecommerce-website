
import {map} from 'rxjs/operators';
import { BaseDataService } from "./base.service";
import { Injectable } from "@angular/core";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { environment } from '../../environments/environment';
import { Response } from "../shared/utility/response";
import { CustomerSearchList } from '../shared/models';


@Injectable({ providedIn: 'root', })
export class CustomerSearchListService extends BaseDataService {

  constructor(http:HttpClient){
    super(http, "CustomerSearchList", environment.serverAPIURL + "/api/CustomerSearchList");
  }

  async addToSearchList(itemId: any) {
    let data = { CustomerSearchListItemId: itemId };

    return await this.http
      .post(environment.serverAPIURL + "/api/CustomerSearchList/addToSearchList", data, {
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

  async addToSearchListArray(itemList: CustomerSearchList[]) {
    let data = { CustomerSearchListArray: itemList };

    return await this.http
      .post(environment.serverAPIURL + "/api/CustomerSearchList/addToSearchListArray", data, {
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

  async getCustomerSearchList() {
    return await this.http
      .post(environment.serverAPIURL + "/api/CustomerSearchList/getCustomerSearchList", {
        withCredentials: true
      })
      .pipe(
        map(res => {
          let response = new Response(res);
          let modelList: CustomerSearchList[] = [];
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


  async clearSearchList() {
    return await this.http
    .post(environment.serverAPIURL + "/api/CustomerSearchList/clearSearchList", {
      withCredentials: true
    })
    .pipe(
      map(res => {
        let response = new Response(res);
        let modelList: CustomerSearchList[] = [];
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
