
import {map, catchError} from 'rxjs/operators';
import { BaseDataService } from "./base.service";
import { Injectable } from "@angular/core";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { environment } from '../../environments/environment';
import { throwError as observableThrowError, Observable } from 'rxjs';
import { Response } from '../shared/utility/response';
import { OrderDetail } from '../shared/models';


@Injectable({       providedIn: 'root', })
export class CustomerService extends BaseDataService {
  constructor(http:HttpClient){
    super(http, "Customer", environment.serverAPIURL + "/api/Customer");
  }

   tokenPhoneVerification:string;
   phoneNoToRegister:string;
  

  async getByProfile(token: string) {
    let data = { "token": token }

    return await this.http.post(environment.serverAPIURL + "/api/customer/getprofile", data, { withCredentials: true }).pipe(
       map(res => {
          let response = new Response(res);
          if (response && response.result && response.result.length > 0) {
             return this.createInstance(response.result[0]);
          } else {
             return null;
          }
       })).toPromise();
 }



 async verifyPhoneSendSMS(phoneNo: string) {
   let data = { "PhoneNo": phoneNo }

   return await this.http.post(environment.serverAPIURL + "/api/customer/verifyPhoneSendSMS", data, { withCredentials: true }).pipe(
      map(res => {
         let response = new Response(res);
         return response;
         // if (response && response.result && response.result.length > 0) {
         //    return response.result[0];
         // } else {
         //    return null;
         // }
      })).toPromise();
}



async verifyPhoneGetToken(phoneNo: string, codeSMS, tokenSMS) {
   let data = { "PhoneNo": phoneNo,  CodeSMS: codeSMS, TokenSMS: tokenSMS}

   return await this.http.post(environment.serverAPIURL + "/api/customer/verifyPhoneGetToken", data, { withCredentials: true }).pipe(
      map(res => {
         let response = new Response(res);
         return response;
         // if (response && response.result && response.result.length > 0) {
         //    return response.result[0];
         // } else {
         //    return null;
         // }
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
    return await this.http.post(environment.serverAPIURL + "/api/customer/login", loginDetail, { withCredentials: true }).pipe(
       map(res => {
          return res;
       }),
       catchError(this.handleError)).toPromise();
 }
 
 logout() {
    return this.http.get(environment.serverAPIURL + "/signout").pipe(
       map(res => res));
 }

 signup(signupDetail) {
    return this.http.post(environment.serverAPIURL + "/api/customer/signup", signupDetail, {}).pipe(
       map(res => {
        return res;
     }),
     catchError(this.handleError)).toPromise();
 }

 deleteUser(data) {
    return this.http.post(environment.serverAPIURL + "/api/user/Delete", data, { withCredentials: true }).pipe(
       map(res => {
          let response = new Response(res);
          return response;
       }));
 }
 async checkCustomerLoggedIn() {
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

 updatePassword(data) {
   return this.http.post(environment.serverAPIURL + "/api/customer/changePassword", data, {}).pipe(
      map(res => {
       return res;
    }),
    catchError(this.handleError)).toPromise();
}

updateEmail(data) {
   return this.http.post(environment.serverAPIURL + "/api/customer/changeEmail", data, {}).pipe(
      map(res => {
       return res;
    }),
    catchError(this.handleError)).toPromise();
}

async updatePhone(data) {
   return await this.http.post(environment.serverAPIURL + "/api/customer/changePhoneNo", data, {}).pipe(
      map(res => {
       return res;
    }),
    catchError(this.handleError)).toPromise();
}

async updateProfile(data) {
   return await this.http.post(environment.serverAPIURL + "/api/customer/updateProfile", data, {}).pipe(
      map(res => {
       return res;
    }),
    catchError(this.handleError)).toPromise();
}

async sendResetPasswordLink(data) {
   return await this.http.post(environment.serverAPIURL + "/api/customer/forgotPassword", data, {}).pipe(
      map(res => {
       return res;
    }),
    catchError(this.handleError)).toPromise();
}

private handleError(error: any) {
  let errMsg = (error.message) ? error.message : error.status ? `${error.status} - ${error.statusText}` : 'Server error';
  return observableThrowError(error);
}

async getToBeReviewed(where = null) {
   let that = this;
   return await this.http.post(environment.serverAPIURL + "/api/customer/getItemsToBeReviewed", { Where: where, OrderBy: this.defaultOrderBy }, { withCredentials: true }).pipe(
      map(res => {
         let response = new Response(res);
         //console.log(response);
         let modelList: any[] = [];
         if (response && response.result) {
            response.result.forEach(element => {
               modelList.push(new OrderDetail(element));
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
 
async getHistoryReviews(where = null) {
   let that = this;
   return await this.http.post(environment.serverAPIURL + "/api/customer/getItemsReviewed", { Where: where, OrderBy: this.defaultOrderBy }, { withCredentials: true }).pipe(
      map(res => {
         let response = new Response(res);
         //console.log(response);
         let modelList: any[] = [];
         if (response && response.result) {
            response.result.forEach(element => {
               modelList.push( new OrderDetail(element));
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
}
