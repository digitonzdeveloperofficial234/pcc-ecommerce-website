
import {map} from 'rxjs/operators';
import { BaseDataService } from "./base.service";
import { Injectable } from "@angular/core";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { environment } from '../../environments/environment';
import { Response, Status } from '../shared/utility/response';


@Injectable({       providedIn: 'root', })
export class OrderService extends BaseDataService {
  constructor(http:HttpClient){
    super(http, "Order", environment.serverAPIURL + "/api/Order");
  }

  async getCustomerOrder(orderId: any) {
    let data = {orderId: orderId}; // CartId: 1
    return await this.http
      .post(environment.serverAPIURL + "/api/order/getcustomerorder", data, {
        withCredentials: true
      })
      .pipe(
        map(res => {
          let response = new Response(res);
          if (response && response.result && response.result.length > 0) {
            return  this.createInstance(response.result[0]);
          } else {
            return null;
          }
        })
      )
      .toPromise();
  }
    
}
