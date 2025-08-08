
import {map, catchError} from 'rxjs/operators';
import { BaseDataService } from "./base.service";
import { Injectable } from "@angular/core";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { environment } from '../../environments/environment';
import { throwError as observableThrowError, Observable } from 'rxjs';
import { Response } from '../shared/utility/response';
@Injectable({       providedIn: 'root', })
export class SystemUserService extends BaseDataService {
  constructor(http:HttpClient){
    super(http, "SystemUser", environment.serverAPIURL + "/api/SystemUser");
  }

  async getByLoginName(loginName: string) {
    console.log(loginName);
    let data = { "LoginName": loginName }

    return await this.http.post(environment.serverAPIURL + "/api/SystemUser" + "/getByLoginName", data, { withCredentials: true }).pipe(
       map(res => {
          let response = new Response(res);
          if (response && response.result && response.result.length > 0) {
             return this.createInstance(response.result[0]);
          } else {
             return null;
          }
       })).toPromise();
 }

 async getByIdWithRoles(Id: number) {
    let data = { "id": Id }
    return await this.http.post(environment.serverAPIURL + "/api/SystemUser" + "/getByIdWithRoles", data, { withCredentials: true }).pipe(
       map(res => {
          let response = new Response(res);
          if (response && response.result && response.result.length > 0) {
             return this.createInstance(response.result[0]);
          } else {
             return null;
          }
       })).toPromise();
 }

 async getByIdWithAccessFeatures() {
    let data = {};
    return await this.http.post(environment.serverAPIURL + "/api/SystemUser" + "/getByIdWithAccessFeatures", data, { withCredentials: true }).pipe(
       map(res => {
          let response = new Response(res);
          if (response && response.result && response.result.length > 0) {
             return this.createInstance(response.result[0]);
          } else {
             return null;
          }
       })).toPromise();
 }

 async getUserLocation() {
    let data = {};
    return await this.http.get("https://ipinfo.io", {}).pipe(
       map(res => {
          if (res && res["country"]) {
             return res;
          } else {
             return null;
          }
       })).toPromise();
 }

  async login(loginDetail) {
    return await this.http.post(environment.serverAPIURL + "/login", loginDetail, { withCredentials: true }).pipe(
       map(res => {
          let a = res;
          return res;
       }),
       catchError(this.handleError)).toPromise();
 }
 private handleError(error: any) {
  let errMsg = (error.message) ? error.message : error.status ? `${error.status} - ${error.statusText}` : 'Server error';
  return observableThrowError(error);
}

logout() {
  return this.http.get(environment.serverAPIURL + "/signout").pipe(
     map(res => res));
}

signup(signupDetail) {
  return this.http.post(environment.serverAPIURL + "/api/user/Insert", signupDetail, {}).pipe(
     map(res => res),
     catchError(error => error));
}

deleteUser(data) {
  return this.http.post(environment.serverAPIURL + "/api/user/Delete", data, { withCredentials: true }).pipe(
     map(res => {
        let response = new Response(res);
        return response;
     }));
}
async checkUserLoggedIn() {
  return await this.http.post(environment.serverAPIURL + "/api/User" + "/isUserLoggedIn", { "": "" }, { withCredentials: true }).pipe(
     map(res => {
        let response = new Response(res);
        if (response && response.result && response.result.length > 0) {
           return true;
        } else {
           return false;
        }
     })).toPromise();
}
    
}
