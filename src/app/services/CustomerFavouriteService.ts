
import {map} from 'rxjs/operators';
import { BaseDataService } from "./base.service";
import { Injectable } from "@angular/core";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { environment } from '../../environments/environment';
import { CustomerFavourite } from '../shared/models';
import { Response } from "../shared/utility/response";


@Injectable({ providedIn: 'root', })
export class CustomerFavouriteService extends BaseDataService {
  constructor(http:HttpClient){
    super(http, "CustomerFavourite", environment.serverAPIURL + "/api/CustomerFavourite");
  }

  async addToFavourite(itemId: any) {
    let data = { CustomerFavouriteItemId: itemId };

    return await this.http
      .post(environment.serverAPIURL + "/api/CustomerFavourite/addToFavourite", data, {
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

  async removeFromFavourite(itemId: any) {
    let data = { CustomerFavouriteItemId: itemId };

    return await this.http
      .post(environment.serverAPIURL + "/api/CustomerFavourite/removeFromFavourite", data, {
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


  async getCustomerFavourites() {
    return await this.http
      .post(environment.serverAPIURL + "/api/CustomerFavourite/getCustomerFavourites", {
        withCredentials: true
      })
      .pipe(
        map(res => {
          let response = new Response(res);
          let modelList: CustomerFavourite[] = [];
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
