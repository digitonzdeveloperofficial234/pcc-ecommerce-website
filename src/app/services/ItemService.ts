
import {map} from 'rxjs/operators';
import { BaseDataService } from "./base.service";
import { Injectable } from "@angular/core";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { environment } from '../../environments/environment';
import { Response, Status } from '../shared/utility/response';
import { LazyLoadEvent } from 'primeng/api';


@Injectable({       providedIn: 'root', })
export class ItemService extends BaseDataService {
  constructor(http:HttpClient){
    super(http, "Item", environment.serverAPIURL + "/api/Item");
  }

  async searchAll(searchString, searchIn, limit, fieldName=null){
    //console.log(month);
    var data = {"SearchString":'%'+searchString+'%', "SearchIn":searchIn, "Limit":limit, "fieldName": fieldName};
    // var headers = new HttpHeaders();
    // headers.append('Content-Type', 'application/json');
    // let headers = this.preapreHeaders();
    return await this.http.post(this.apiURL + "/searchAll", data).pipe(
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

  async getAllLLCustomer(bodyParam: any, lazyLoadEvent: LazyLoadEvent, otherData: any = null) {
    this.lastResponseStatus = null;
    let bodyParamNew = new Object();
    bodyParamNew["Where"] = bodyParam;
    bodyParamNew["LazyLoadEvent"] = lazyLoadEvent;
    bodyParamNew["OtherData"] = otherData;
    return await this.http.post(this.apiURL + "/getAllLLCustomer", bodyParamNew, { withCredentials: true }).pipe(
       map(res => {
          let response = new Response(res);
          let modelList: any[] = [];
          if (response && response.result) {
             response.result.forEach(element => {
                modelList.push(this.createInstance(element));
             });
             this.lastResponseStatus = response.status;
          }
          return modelList;
       })).toPromise();
 }

    
}
