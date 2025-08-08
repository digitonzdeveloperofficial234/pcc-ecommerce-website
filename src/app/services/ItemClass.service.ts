import { BaseDataService } from "./base.service";
import { Injectable } from "@angular/core";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import {map} from 'rxjs/operators';
import { CommonData } from './CommonData.service';
import { ItemClass } from '../shared/models';
import { Response, Status } from '../shared/utility/response';
import { environment } from '../../environments/environment';


@Injectable({ providedIn: 'root', })
export class ItemClassService extends BaseDataService {
  constructor(http:HttpClient){
    super(http, "ItemClass", environment.serverAPIURL + "/api/ItemClass");
  }

  async getAll(){      
    //console.log("getAll");
    //let itemClassList = await this.getAllByLevel(ItemClassLevels.HEADOFFICE,null);
    let itemClassList = await this.getAllByLevel(null,null);
    //console.log(itemClassList);
    return itemClassList;
  }

  
  async getAllByLevel(itemClassLevel:number, itemClassParentId:number){
      
    let that = this;
    var data = {
      "ItemClassParentId":itemClassParentId,
      "ItemClassLevel":itemClassLevel
    };

    // var headers = new HttpHeaders();
    // headers.append('Content-Type', 'application/json');


    // let headers = this.preapreHeaders();  // Commented by AN.
    // return await this.http.post(this.apiURL + "/getAll", data,{headers:headers, withCredentials: true}).pipe(
      return await this.http.post(this.apiURL + "/getAll", data,{withCredentials: true}).pipe(
            map(res=>{
              var response = new Response(res);
              var modelList:any[] = [];
              if(response && response.result){
                    response.result.forEach(element => {
                          modelList.push(this.createInstance(element));
                    });
              }
              that.cacheList = modelList;
              //console.log(this.cacheList);
              that.refreshCount += 1;
              return modelList;
        })).toPromise();
  }
    


  async getAllWithChildren(itemClassListObject?){
    let data = {};
    // var headers = new HttpHeaders();
    // headers.append('Content-Type', 'application/json');
    
    // let headers = this.preapreHeaders();  // Commented by AN.
    // return await this.http.post(appConfig.serverAPIURL + "/api/ItemClass" + "/getAllWithChildren", data,{headers:headers, withCredentials: true}).pipe(
    
    
    return await this.http.post(environment.serverAPIURL + "/api/ItemClass" + "/getAllWithChildren", data,{withCredentials: true}).pipe(
      map(res=>{
            var response = new Response(res);
            itemClassListObject.itemClassList1 = [];
            //console.log(response.result);
            if(response && response.result && response.result.length > 0){
              this.prepareList(itemClassListObject.itemClassList1, response.result);
              //console.log(itemClassListObject);
              return <ItemClass[]> itemClassListObject.itemClassList1;
            }

            //return itemClassList;
            
    })).toPromise();

  }


  async getSelectItemsFromList(list:ItemClass[], idFeildNameParam=null, nameFeildNameParam=null) {
    let idFieldName = this.modelName+"Id";
    let nameFieldName = this.modelName+"Name";
    if(idFeildNameParam){
          idFieldName = idFeildNameParam;
    }
    if(nameFeildNameParam){
          nameFieldName = nameFeildNameParam;
    }
    let listSelectItem =[];
    list.forEach((baseModel:ItemClass) => {
          listSelectItem.push({label: baseModel[nameFieldName], value: baseModel[idFieldName], ItemClassLevel:baseModel.ItemClassLevel})
    });
    return listSelectItem;
  }



  async getSelectItemsCodeNameFromList(list:ItemClass[]) {
    let listSelectItem =[];
    list.forEach((itemClass:ItemClass) => {
          listSelectItem.push({label: itemClass.ItemClassCode + " - " + itemClass.ItemClassName, value: itemClass.ItemClassId, ItemClassLevel:itemClass.ItemClassLevel})
    });
    return listSelectItem;
  }


  async prepareList(itemClassListObject, result){
    //console.log(result);
    result.forEach((element) => {
      itemClassListObject.push(this.createInstance(element));
    })
    //console.log(itemClassListObject);

  }  

  isManagedByCentralSever():boolean{
    return true;
  } 

  isPartialEditingAllowedIfManagedCentrally():boolean{
    return false;
  }

}



