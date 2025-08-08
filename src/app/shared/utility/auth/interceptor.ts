import { Injectable } from "@angular/core";
import {
  HttpEvent,
  HttpInterceptor,
  HttpHandler,
  HttpRequest,
  HttpErrorResponse,
} from "@angular/common/http";
import { throwError, Observable, BehaviorSubject, of } from "rxjs";
import { catchError, filter, take, switchMap, finalize } from "rxjs/operators";
import { AuthService } from "./auth.service";
import { MessageService } from "primeng/api";
import { AppInjector } from "../../../app.module";
import { CommonData } from "src/app/services/CommonData.service";
import { NavbarService } from "src/app/pages/nav-bar/nav-bar.service";
import { Router } from "@angular/router";
@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  private AUTH_HEADER = "Authorization";
  // private token = null;
  private refreshTokenInProgress = false;
  private refreshTokenSubject: BehaviorSubject<any> = new BehaviorSubject<any>(
    null
  );
  // private messageService: MessageService
  messageService: MessageService;
  navbarService: NavbarService;
  constructor(public auth: AuthService, private router: Router) {
    this.messageService = AppInjector.get(MessageService);
    this.navbarService = AppInjector.get(NavbarService);
  }

  intercept(
    req: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    // if (!req.headers.has('Content-Type')) {
    //   req = req.clone({
    //     headers: req.headers.set('Content-Type', 'application/json'),

    //   });
    // }
    let ignore =
      typeof req.body === "undefined" ||
      req.body === null ||
      req.body.toString() === "[object FormData]" ||
      req.headers.has("Content-Type");

    if (ignore) {
      return next.handle(req);
    }

    if (!req.headers.has("Content-Type")) {
      req = req.clone({
        headers: req.headers.set("Content-Type", "application/json"),
      });
    }
    req = this.addAuthenticationToken(req);
    req = this.addCurrentLocation(req);

    return next.handle(req).pipe(
      catchError((error: HttpErrorResponse) => {
        if (error && error.status === 400) {
          this.handleError(error);
        }
        // else if(error && error.error && error.error.status && error.error.status.code >= 90  && error.error.status.code <= 99) {
        //   console.log('i am here calling you boss');
        //   this.navbarService.setLoginOptionStatus(false);
        //   CommonData.clearLocalStorage();
        // }
        else {
          this.handleError(error);
          return throwError(error);
        }
      })
    );

    // return next.handle(req).pipe(
    //   catchError((error: HttpErrorResponse) => {
    //     if (error && error.status === 401) {
    //       // 401 errors are most likely going to be because we have an expired token that we need to refresh.
    //       if (this.refreshTokenInProgress) {
    //         // If refreshTokenInProgress is true, we will wait until refreshTokenSubject has a non-null value
    //         // which means the new token is ready and we can retry the request again
    //         return this.refreshTokenSubject.pipe(
    //           filter(result => result !== null),
    //           take(1),
    //           switchMap(() => next.handle(this.addAuthenticationToken(req)))
    //         );
    //       } else {

    //         this.refreshTokenInProgress = true;

    //         // Set the refreshTokenSubject to null so that subsequent API calls will wait until the new token has been retrieved
    //         this.refreshTokenSubject.next(null);

    //         return this.refreshAccessToken().pipe(
    //           switchMap((success: boolean) => {
    //             this.refreshTokenSubject.next(success);
    //             return next.handle(this.addAuthenticationToken(req));
    //           }),
    //           // When the call to refreshToken completes we reset the refreshTokenInProgress to false
    //           // for the next time the token needs to be refreshed
    //           finalize(() => this.refreshTokenInProgress = false)
    //         );
    //       }
    //     } else {
    //       return throwError(error);
    //     }
    //   })
    // );
  }

  private handleError(error) {
    if (error && error.error && error.error.status && error.error.status.code) {
      // Server threw a proper error
      console.log(error);
      let code = error.error.status.code;
      if (error.error.status.message) {
        this.messageService.add({
          key: "login",
          severity: "error",
          summary: "Server Error",
          detail: error.error.status.message,
        });
      } else {
        this.messageService.add({
          key: "login",
          severity: "error",
          summary: "Server Error",
          detail: "Server error with code " + error.error.status.code,
        });
      }
     this.CheckCodeAndClearStorage(code);
     throw(error);
      return;
    }


    this.CheckCodeAndClearStorage(error && error.status && error.status.code)
    
    // if (error && error.)

    // Server threw an improper error
    /*
    if(error && error.error &&  error.error.message){
      this.messageService.add({ key: 'apptst', severity: 'error', summary: 'Server Error', detail: error.error.message });
      
    } else if(error && error.statusText) {
      this.messageService.add({key:'apptst', severity: 'error', summary: 'Server Error', detail: error.statusText });
    } else if(error && error.message) {
        this.messageService.add({key: 'apptst', severity: 'error', summary: 'Server Error', detail: error.message });
    } else {
      this.messageService.add({key: 'apptst', severity: 'error', summary: 'Server Error', detail: 'Unkown Server Error.' });
    }
    */
  }

  private CheckCodeAndClearStorage(code: number) {
    if ((code == 403) || (code >= 90 && code <= 99)) {
      CommonData.removeCurrentToken();
      CommonData.removeCurrentCustomer();
      CommonData.removeCurrentUser();
      CommonData.removeCurrentCart();
      CommonData.clearSessionStorage();
      CommonData.clearLocalStorage();
      this.navbarService && this.navbarService.setLoginOptionStatus(false);
    }
  }

  private refreshAccessToken(): Observable<any> {
    return of(this.auth.getToken());
  }

  private addAuthenticationToken(request: HttpRequest<any>): HttpRequest<any> {
    // If we do not have a token yet then we should not set the header.
    // Here we could first retrieve the token from where we store it.
    if (!this.auth.getToken()) {
      return request;
    }
    // If you are calling an outside domain then do not add the token.
    /*
        if (!request.url.match(/www.mydomain.com\//)) {
            return request;
        }
    */
    return request.clone({
      headers: request.headers.set(this.AUTH_HEADER, this.auth.getToken()),
    });
  }

  private addCurrentLocation(request: HttpRequest<any>): HttpRequest<any> {
    const locationId = CommonData.getCurrentLocation().LocationId || null;
    if (request && request.body) {
      request.body["LocationId"] = locationId;
    }
    return request;
  }
}
