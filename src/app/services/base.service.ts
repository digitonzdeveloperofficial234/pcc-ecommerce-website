import { catchError, map } from 'rxjs/operators';

//import { Headers } from '@angular/http';
import { appConfig } from '../shared/utility/config';
import { Response, Status } from '../shared/utility/response';
import { Observable } from 'rxjs';

// tslint:disable-next-line:import-blacklist
import 'rxjs/Rx';
import { BaseModel } from '../shared/models/BaseModel';




import * as model from '../shared/models';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { SelectItem, LazyLoadEvent } from 'primeng/api';

import { Helper } from '../shared/utility/helper';
import { environment } from 'src/environments/environment';
// @Injectable({
//       providedIn: 'root',
// })
export class BaseDataService {

   cacheListByBusinessEntityId: any[][];
   refreshCountByBusinessEntityId: number[];
   cacheList: any[];
   refreshCount: number;
   lastResponseStatus: Status;
   defaultOrderBy: any[] = [];

   constructor(protected http: HttpClient,
      protected modelName?: string,
      protected apiURL?: string) {
      this.refreshCount = 0;
      this.refreshCountByBusinessEntityId = [];
      this.cacheListByBusinessEntityId = [];
      //this.defaultOrderBy = [];
      // this.refreshCountByBusinessEntityId[1] = 0;
      // this.refreshCountByBusinessEntityId[2] = 0;
      // this.refreshCountByBusinessEntityId[3] = 0;
      // this.refreshCountByBusinessEntityId[4] = 0;
      // this.refreshCountByBusinessEntityId[5] = 0;
   }

   // factory<T>(item?: any): T {
   //       let type: new (item?: any) => T;
   //       return new type(item);
   // }

   factory<T>(type: { new(): T }): T {
      return new type();
   }


   async getCacheList(refresh: boolean = true) {

      //console.log(this.refreshCount);
      // console.log(this.modelName);
      if (refresh || this.refreshCount === 0) {
         await this.getAll();
      }
      return this.cacheList;
   }

   async getSelectItems(refresh: boolean = true) {
      let list = await this.getCacheList(refresh);
      let listSelectItem = await this.getSelectItemsFromList(list);
      return listSelectItem;
   }

   async getSelectItemsCode(refresh: boolean = true) {
      let list = await this.getCacheList(refresh);
      let listSelectItem = await this.getSelectItemsFromList(list, null, this.modelName + "Code");
      return listSelectItem;
   }


   async getSelectItemsCodeFromList(list) {
      let listSelectItem = await this.getSelectItemsFromList(list, null, this.modelName + "Code");
      return listSelectItem;
   }

   async getSelectItemsCodeName(refresh: boolean = true) {
      let list = await this.getCacheList(refresh);
      let listSelectItem = [];
      if (list && list.length > 0) {
         list.forEach((baseModel: any) => {
            listSelectItem.push({ label: baseModel[this.modelName + "Code"] + " - " + baseModel[this.modelName + "Name"], value: baseModel[this.modelName + "Id"] })
         });
      }
      return listSelectItem;

   }

   async getSelectItemsFromList(list: any[], idFeildNameParam = null, nameFeildNameParam = null) {
      let idFieldName = this.modelName + "Id";
      let nameFieldName = this.modelName + "Name";
      if (idFeildNameParam) {
         idFieldName = idFeildNameParam;
      }
      if (nameFeildNameParam) {
         nameFieldName = nameFeildNameParam;
      }
      let listSelectItem = [];
      if (list && list.length > 0) {
         list.forEach((baseModel: any) => {
            listSelectItem.push({ label: baseModel[nameFieldName], value: baseModel[idFieldName] })
         });
      }
      return listSelectItem;
   }

   async getCacheListByBusinessEntityId(businessEntityId: number, refreshCountByBusinessEntityId?: boolean) {
      // console.log(this.refreshCountByBusinessEntityId);
      // console.log(this.modelName);
      if (!this.refreshCountByBusinessEntityId[businessEntityId]) {
         this.refreshCountByBusinessEntityId[businessEntityId] = 0;
      }

      if (refreshCountByBusinessEntityId || this.refreshCountByBusinessEntityId[businessEntityId] === 0) {
         try {
            await this.getAllByBusinessEntityId(businessEntityId, null);

         } catch (error) {

         }
      }

      return this.cacheListByBusinessEntityId[businessEntityId];

   }


   async getAll(where = null) {
      let that = this;
      return await this.http.post(this.apiURL + "/GetAll", { Where: where, OrderBy: this.defaultOrderBy }, { withCredentials: true }).pipe(
         map(res => {
            let response = new Response(res);
            //console.log(response);
            let modelList: any[] = [];
            if (response && response.result) {
               response.result.forEach(element => {
                  modelList.push(this.createInstance(element));
               });
            }
            //console.log(modelList);
            if (!where) {
               that.cacheList = modelList;
               //console.log(this.cacheList);
               that.refreshCount += 1;
            }
            return modelList;
         })).toPromise();
   }

   async getAllByBusinessEntityId(businessEntityId: number, event: LazyLoadEvent) {

      if (!businessEntityId) {
         businessEntityId = 1;
      }
      let that = this;
      let bodyParams = { "BusinessEntityId": businessEntityId, "LazyLoadEvent": event };
      return await this.http.post(this.apiURL + "/GetAllByBusinessEntityId", bodyParams, { withCredentials: true }).pipe(
         map(res => {
            let response = new Response(res);
            let modelList: any[] = [];
            if (response && response.result) {
               response.result.forEach(element => {
                  modelList.push(this.createInstance(element));
               });
               this.lastResponseStatus = response.status;
            }

            if (!that.cacheListByBusinessEntityId[businessEntityId]) {
               that.cacheListByBusinessEntityId[businessEntityId] = [];
            }
            that.cacheListByBusinessEntityId[businessEntityId] = modelList;
            if (!that.refreshCountByBusinessEntityId[businessEntityId]) {
               that.refreshCountByBusinessEntityId[businessEntityId] = 0
            }
            that.refreshCountByBusinessEntityId[businessEntityId] += 1;
            return modelList;
         })).toPromise();
   }


   async getAllLL(bodyParam: any, lazyLoadEvent: LazyLoadEvent, otherData: any = null) {
      this.lastResponseStatus = null;
      let bodyParamNew = new Object();
      bodyParamNew["Where"] = bodyParam;
      bodyParamNew["LazyLoadEvent"] = lazyLoadEvent;
      bodyParamNew["OtherData"] = otherData;
      return await this.http.post(this.apiURL + "/getAllLL", bodyParamNew, { withCredentials: true }).pipe(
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

   async getById(data: number) {
      return await this.http.post(this.apiURL + "/GetById", { id: data }, { withCredentials: true }).pipe(
         map(res => {
            let response = new Response(res);
            if (response && response.result && response.result.length > 0) {
               return this.createInstance(response.result[0]);
            } else {
               return null;
            }
         })).toPromise();
   }

   async create(data: BaseModel) {
      data = this.prepareDateBeforeSending(data);
      return await this.http.post(this.apiURL + "/Insert", data, { withCredentials: true }).pipe(
         map(res => {
            let response = new Response(res);
            if (response && response.result && response.result.length > 0) {
               return this.createInstance(response.result[0]);
            } else {
               return null;
            }
         }),
         catchError(err => {
            console.log(err.error);
            let response = new Response(err.error);
            if (response && response.result && response.result.length > 0) {
               return Observable.throw(response);
            } else {
               return Observable.throw(err.error);
            }

         }))
         .toPromise();

   }


   async update(data: BaseModel) {
      data = this.prepareDateBeforeSending(data);
      return await this.http.post(this.apiURL + "/Update", data, { withCredentials: true }).pipe(
         map(res => {
            let response = new Response(res);
            if (response && response.result && response.result.length > 0) {
               return this.createInstance(response.result[0]);
            } else {
               return null;
            }
         }),
         catchError(err => {
            console.log(err.error);
            let response = new Response(err.error);
            if (response && response.result && response.result.length > 0) {
               return Observable.throw(response);
            } else {
               return Observable.throw(err.error);
            }

         }))
         .toPromise();
   }

   async createWithName(name: string) {
      let nameField = this.modelName + "Name"
      let tmpObj = {};
      tmpObj[nameField] = name;
      let objectInstance = this.createInstance(tmpObj);
      return await this.http.post(this.apiURL + "/Insert", objectInstance, { withCredentials: true }).pipe(
         map(res => {
            let response = new Response(res);
            if (response && response.result && response.result.length > 0) {
               return this.createInstance(response.result[0]);
            } else {
               return null;
            }
         })).toPromise();
   }

   async createWithNameSelectItem(name: string) {
      let idField = this.modelName + "Id"
      let nameField = this.modelName + "Name"
      let tmpObj = {};
      tmpObj[nameField] = name;
      let objectInstance = this.createInstance(tmpObj);

      return await this.http.post(this.apiURL + "/Insert", objectInstance, { withCredentials: true }).pipe(
         map(res => {
            //console.log(res);
            let response = new Response(res);
            if (response && response.result && response.result.length > 0) {
               let item = this.createInstance(response.result[0]);
               this.cacheList.push(item);
               //console.log(this.cacheList);      
               let selectItem: SelectItem = { label: item[nameField], value: item[idField] };
               return selectItem;
            } else {
               return null;
            }
         }),
         // catchError(err => {
         //       console.log(err.error);
         //       let response = new Response(err.error);
         //       if(response && response.result && response.result.length > 0){
         //             return this.createInstance(response.result[0]);
         //       }else{
         //             return Observable.throw(err.error);
         //       }

         // })
      ).toPromise();
   }


   async delete(data: BaseModel) {
      return await this.http.post(this.apiURL + "/Delete", data, { withCredentials: true }).pipe(
         map(res => {
            let response = new Response(res);
            return response.result;
         }))
         .toPromise();

   }

   prepareDateBeforeSending(data) {
      Object.keys(data).forEach(function (item: any) {
         if (data[item] instanceof Date && !isNaN(data[item].valueOf())) {
            data[item + "EPOCH"] = Helper.getEPOCH(data[item]);
         }
      });
      return data;
   }

   createInstance(arg) {
      if (!model[this.modelName]) {
         alert("ERROR, model '" + this.modelName + "' not found in index file")
      }
      let instance = new model[this.modelName](arg);
      return instance;
   }

   async errorHandler(error) {
      let response = new Response(error.json());
      return response;
      //return this.createInstance(null);
      //console.log(response);
   }
}

