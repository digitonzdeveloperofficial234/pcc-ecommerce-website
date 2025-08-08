
import {map} from 'rxjs/operators';
import { BaseDataService } from "./base.service";
import { Injectable } from "@angular/core";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { environment } from '../../environments/environment';


@Injectable({       providedIn: 'root', })
export class CartDetailService extends BaseDataService {
  constructor(http:HttpClient){
    super(http, "CartDetail", environment.serverAPIURL + "/api/CartDetail");
  }
    
}
