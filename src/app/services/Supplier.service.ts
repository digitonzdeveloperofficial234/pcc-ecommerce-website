import { BaseDataService } from "./base.service";
import { Injectable } from "@angular/core";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Response, Status } from '../shared/utility/response';


import {map} from 'rxjs/operators';

import { error } from 'selenium-webdriver';
import {Observable} from 'rxjs';
import { CommonData } from './CommonData.service';
import { environment } from '../../environments/environment';

@Injectable({       providedIn: 'root', })
export class SupplierService extends BaseDataService {
  constructor(http:HttpClient){
    super(http, "Supplier", environment.serverAPIURL + "/api/Supplier");
  }


  
  async getSuppliesFromCentralServer(token, searchString){
    // var headers = new HttpHeaders();
    // headers.append('Content-Type', 'application/json');
    // let headers = this.preapreHeaders(token);
    let data = {
      "SearchString":searchString
      // "PayrollPeriodId" : payrollPeriodId,
      // "LocationId" : locationId,
      // "IsSubLocation" : isSubLocation
    }
    return await this.http.post(environment.serverAPIURL + "/api/Supplier/searchSuppliers", data,{withCredentials: true}).pipe(
          map(res=>{
                var response = new Response(res);
                var modelList:any[] = [];
                if(response && response.result){
                  modelList = response.result;
                  // response.result.forEach(element => {
                  //       modelList.push(this.createInstance(element));
                  // });
                }
                return modelList;
    })).toPromise();
  }


  
  async searchAll(searchString, searchIn, limit){
    //console.log(month);
    var data = {"SearchString":'%'+searchString+'%', "SearchIn":searchIn, "Limit":limit};
    // var headers = new HttpHeaders();
    // headers.append('Content-Type', 'application/json');
    // let headers = this.preapreHeaders();
    return await this.http.post(this.apiURL + "/searchAll", data,{ withCredentials: true}).pipe(
          map(res=>{
                var response = new Response(res);
                var modelList:any[] = [];
                if(response && response.result){
                      response.result.forEach(element => {
                            modelList.push(this.createInstance(element));
                      });
                }
                return modelList;
    })).toPromise();
  }

  // async saveListFromCentralServer(supplierList:Supplier[]){
  //   // var headers = new HttpHeaders();
  //   // headers.append('Content-Type', 'application/json');
  //   let data = {
  //     "RecordList" : supplierList,
  //   }

  //   let headers = this.preapreHeaders();
  //   return await this.http.post(this.apiURL + "/saveListFromCentralServer", data,{headers:headers, withCredentials: true}).pipe(
  //     map(res=>{
  //       var response = new Response(res);
  //       var modelList:Supplier[] = [];
  //       if(response && response.result){
  //         //modelList = response.result;
  //         response.result.forEach(element => {
  //               modelList.push(this.createInstance(element));
  //         });
  //       }
  //       return modelList;
  //   })).toPromise();
  // }


  isManagedByCentralSever():boolean{
    //console.log("true");
    return true;
  }
  isPartialEditingAllowedIfManagedCentrally():boolean{
    return true;
  }

  
}




