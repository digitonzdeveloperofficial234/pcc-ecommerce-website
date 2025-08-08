import { Injectable, Inject } from '@angular/core';
import { CommonData } from 'src/app/services/CommonData.service';
import { Router } from '@angular/router';
import { LOCAL_STORAGE } from '@ng-toolkit/universal';
@Injectable()
export class AuthService {

   apiStorageKey = 'token';
   userStorageKey = 'user_data';
   // currentUser: User = null;
   isLoggedInBool = false;
   constructor(@Inject(LOCAL_STORAGE) private localStorage: any, private router: Router) {
      // this.currentUser = this.getUser();
   }

   setToken(token: string) {
      this.localStorage.setItem(this.apiStorageKey, token);
   }

   getToken() {
      return CommonData.getCurrentToken();
   }

   removeToken() {
      this.localStorage.removeItem(this.apiStorageKey);
      CommonData.removeCurrentToken();
   }

   // setUser(user: User) {
   //    this.currentUser = user;
   //    localStorage.setItem(this.userStorageKey, JSON.stringify(user));
   // }

   getUser() {
      const userData = this.localStorage.getItem(this.userStorageKey);
      if (userData !== 'undefined') {
         return JSON.parse(userData);
      } else {
         this.logout();
      }
   }
   
   removeUser() {
      this.localStorage.removeItem(this.userStorageKey);
      CommonData.removeCurrentCustomer();
   }

   isLoggedIn() {
      if (this.getUser()) {
         this.isLoggedInBool = true;
         return true;
      } else {
         this.isLoggedInBool = false;
         return false;
      }
   }
   login(data: object) {
      if (data !== null || data !== undefined) {
         this.isLoggedInBool = true;
         // this.setUser(data as User);
         if (data['api_token']) {
            this.setToken(data['api_token']);
         }
      }
   }
   logout() {
      this.isLoggedInBool = false;
      // this.currentUser = null;
      this.removeToken();
      this.removeUser();
      CommonData.clearLocalStorage();
      this.router.navigateByUrl('/home');
      
   }
   // Setters
   setAndSaveCurrentUser(data: object) {
      // this.currentUser = data as User;
      // this.setUser(this.currentUser);
   }
}