import { BaseDataService } from './base.service';
import { Location } from '../shared/models/Location';
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../environments/environment';
import {map} from 'rxjs/operators';
import {Response} from '../shared/utility/response';
import { CommonData } from './CommonData.service';

@Injectable({ providedIn: 'root', })
export class LocationService extends BaseDataService {
  constructor(http:HttpClient) {
    super(http, 'Location', environment.serverAPIURL + '/api/Location');
  }

  async getAll(locationLevel=null, locationParentId=null) {
    const locationList = await this.getAllByLevel(locationLevel, locationParentId);
    return locationList;
  }


  async getAllByLevel(locationLevel: number, locationParentId: number) {

    const that = this;
    const data = {
      LocationParentId: locationParentId,
      LocationLevel: locationLevel
    };
    return await this.http.post(this.apiURL + '/getAll', data, { withCredentials: true}).pipe(
            map(res => {
              const response = new Response(res);
              const modelList: any[] = [];
              if (response && response.result) {
                    response.result.forEach(element => {
                          modelList.push(this.createInstance(element));
                    });
              }
              that.cacheList = modelList;
              // console.log(this.cacheList);
              that.refreshCount += 1;
              return modelList;
        })).toPromise();
  }



  async getAllWithChildren(locationListObject) {
    const data = {};
    return await this.http.post(environment.serverAPIURL + '/api/Location' + '/getAllWithChildren', data, {withCredentials: true}).pipe(
      map(res => {
            const response = new Response(res);
            locationListObject.locationList1 = [];
            if (response && response.result && response.result.length > 0) {
              this.prepareList(locationListObject.locationList1, response.result);
              return locationListObject.coaList1 as Location[];
            }

            // return locationList;

    })).toPromise();

  }


  async getSelectItemsFromList(list: Location[], idFeildNameParam= null, nameFeildNameParam= null) {
    let idFieldName = this.modelName + 'Id';
    let nameFieldName = this.modelName + 'Name';
    if (idFeildNameParam) {
          idFieldName = idFeildNameParam;
    }
    if (nameFeildNameParam) {
          nameFieldName = nameFeildNameParam;
    }
    const listSelectItem = [];
    list.forEach((baseModel: Location) => {
          listSelectItem.push({label: baseModel[nameFieldName], value: baseModel[idFieldName], LocationLevel: baseModel.LocationLevel});
    });
    return listSelectItem;
  }



  async getSelectItemsCodeNameFromList(list: Location[]) {
    const listSelectItem = [];
    list.forEach((location: Location) => {
          listSelectItem.push({label: location.LocationCode + ' - ' + location.LocationName, value: location.LocationId, LocationLevel: location.LocationLevel});
    });
    return listSelectItem;
  }


  async prepareList(locationListObject, result) {
    result.forEach((element) => {
      locationListObject.push(this.createInstance(element));
    });
  }



}



