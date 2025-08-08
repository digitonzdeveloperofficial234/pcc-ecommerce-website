
import {map} from 'rxjs/operators';
import { BaseDataService } from "./base.service";
import { Injectable } from "@angular/core";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { environment } from '../../environments/environment';
import { Response, Status } from '../shared/utility/response';


@Injectable({providedIn: 'root', })
export class ItemProductService extends BaseDataService {
  constructor(http:HttpClient){
    super(http, "ItemProduct", environment.serverAPIURL + "/api/ItemProduct");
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

}
