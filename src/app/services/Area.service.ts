
import {map} from 'rxjs/operators';
import { BaseDataService } from "./base.service";
import { Injectable } from "@angular/core";
import { HttpClient, HttpHeaders } from "@angular/common/http";

import 'rxjs/Rx';
import { CommonData } from './CommonData.service';
import { appConfig } from '../shared/utility/config';
import { environment } from '../../environments/environment';

@Injectable({providedIn: 'root', })
export class AreaService extends BaseDataService {
  
  constructor(http:HttpClient){
    super(http, "Area", environment.serverAPIURL + "/api/Area");
  }
}
