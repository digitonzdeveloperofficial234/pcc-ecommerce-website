import {
  Location,
  SystemSetting,
  SystemUser,
  SystemAccessFeature,
  BusinessEntity,
  SystemRole,
  Customer,
  Cart,
  CustomerFavourite
} from "../shared/models";

import { Injectable, Inject } from "@angular/core";

import { Router } from "@angular/router";
import { SelectItem } from 'primeng/api';
import { LOCAL_STORAGE } from '@ng-toolkit/universal';
import { LocalstorageService } from './Localstorage.service';

@Injectable({ providedIn: "root" })
export class CommonData {
 constructor(
   //@Inject(LOCAL_STORAGE) private localStorage: LocalstorageService
   @Inject(LOCAL_STORAGE) private localStorage: LocalstorageService
   ) {}

  static localStorage = new LocalstorageService();

  static isUserAllowedToEditInvoice(route: Router): boolean {
    throw new Error("Method not implemented.");
  }

  public static getVTypeCode(vTypeId: number) {
    let key = Object.keys(VoucherTypeIds).find(
      k => VoucherTypeIds[k] === vTypeId
    );
    return key;
  }

  public static isFeatureAllowedAny(
    featureCodes: string[],
    accessLevels: AccessLevels[]
  ) {
    if (
      accessLevels == null ||
      accessLevels.length == 0 ||
      !this.getSystemAccessFeatureList() ||
      this.getSystemAccessFeatureList().length == 0
    ) {
      return false;
    }

    let features = this.getSystemAccessFeatureList().filter(x =>
      featureCodes.includes(x.SystemAccessFeatureCode)
    );
    if (!features || features.length == 0) {
      return false;
    }

    if (accessLevels.includes(AccessLevels.VIEW)) {
      return true;
    }

    // ASKED ACCESSLEVELS DOES NOT CONTAIN "ANY"
    // if(!feature.SystemRoleDetailAccessLevel){
    //     return false;
    // }

    let isFound = false;

    features.forEach(feature => {
      if (feature.SystemRoleDetailAccessLevel) {
        accessLevels.forEach(accessLevel => {
          if (
            feature.SystemRoleDetailAccessLevel.split(",").find(
              x => parseInt(x) === accessLevel
            )
          ) {
            isFound = true;
          }
        });
      }
    });

    return isFound;
  }

  public static isFeatureAllowed(
    featureCode: string,
    accessLevel: AccessLevels,
    locationId
  ) {
    let systemAccessFeatureList = this.getSystemAccessFeatureList();
    if (
      accessLevel == null ||
      !systemAccessFeatureList ||
      systemAccessFeatureList.length == 0
    ) {
      return false;
    }
    let featuresByCode = systemAccessFeatureList.filter(
      x =>
        x.SystemAccessFeatureCode == featureCode &&
        x.SystemRoleDetailAccessLevelArray.includes(accessLevel)
    );
    if (!featuresByCode || featuresByCode.length == 0) {
      return false;
    }
    if (
      featuresByCode.length == 1 &&
      !featuresByCode[0].SystemRoleDetailLocationLevel
    ) {
      // Location is "All" selected for location access level
      return true;
    }

    // let filteredLocationList = CommonData.getFilteredLocationList();
    // if(!filteredLocationList){
    //     return false
    // }

    // Does locationId exists in filtered location hirarchy?
    // let location = this.getFilteredLocationList().find(x => x.LocationId == locationId);
    // if(!location){
    //     return false;
    // }

    // Does Location Level exists in SystemRoleDetailLocationLevelArray
    // if(featuresByCode.find(x => x.SystemRoleDetailLocationLevel == location.LocationLevel)){
    //     return true
    // }

    return false;
  }

  public static isAccessLevelAvailable(
    systemAccessFeature: SystemAccessFeature,
    accessLevel: AccessLevels
  ) {
    if (!systemAccessFeature.SystemAccessFeatureAvailableAccessLevel) {
      return false;
    }

    if (
      systemAccessFeature.SystemAccessFeatureAvailableAccessLevel.split(
        ","
      ).find(x => parseInt(x) == accessLevel)
    ) {
      // console.log(this.systemAccessFeatureList);
      return true;
    }
    return false;
  }

  public static isUserGroupAdministrator() {
    return CommonData.isFeatureAllowed(
      "Group Administration",
      AccessLevels.VIEW,
      null
    );
  }

  public static IsVoucherReviewAllowed(vTypeId, vLocationId) {
    // console.log(vTypeId);
    let vTypeCode = CommonData.getVTypeCode(vTypeId);
    // console.log(vTypeCode);
    return CommonData.isFeatureAllowed(
      vTypeCode,
      AccessLevels.REVIEW,
      vLocationId
    );
  }

  public static IsVoucherApprovalAllowed(vTypeId, vlocationId) {
    let vTypeCode = CommonData.getVTypeCode(vTypeId);
    return CommonData.isFeatureAllowed(
      vTypeCode,
      AccessLevels.APPROVE,
      vlocationId
    );
  }

  public static isUserAllowedToCancelRequet() {
    if (
      this.getCurrentUser(null).SystemUserBusinessEntityId ==
      CommonData.getCurrentBusinessEntity().BusinessEntityId
    ) {
      return CommonData.isFeatureAllowed(
        "Invoice Cancel Request",
        AccessLevels.VIEW,
        CommonData.getCurrentLocation().LocationId
      );
    } else {
      return false;
    }
  }

  public static getBaseCurrencyId() {
    let baseCurrencyId = CommonData.getSetting("BaseCurrency");
    if (baseCurrencyId) {
      return parseInt(baseCurrencyId);
    } else {
      return null;
    }
  }

  public static isCurrentUserBelongsToCurrentBusinessEntity(
    router: Router
  ): boolean {
    const currentUser = CommonData.getCurrentUser(router);
    if (!currentUser) {
      router.navigate(["/pages/login"]);
    }
    const businessEntity = CommonData.getCurrentBusinessEntity();
    if (!businessEntity) {
      router.navigate(["/pages/login"]);
    }

    return (
      currentUser.SystemUserBusinessEntityId == businessEntity.BusinessEntityId
    );
  }

  public static getCurrentLocationId(router: Router): number {
    const currentLocation = CommonData.getCurrentLocation();
    if (!currentLocation) {
      router.navigate(["/pages/login"]);
    }
    return currentLocation.LocationId;
  }

  public static cloneObject(source, destination = null) {
    if (!destination) {
      const destination = {};
    }
    destination = JSON.parse(JSON.stringify(source));
    return destination;
    // Object.keys(record).forEach(function(key,index) {
  }

  // public static getCreateVoucherComponent(voucherTypeId):any{

  //     let component;

  //     switch(voucherTypeId){
  //       case VoucherTypeIds.BP:
  //         component = CreateAccountVoucherBPComponent;
  //         break;
  //       case VoucherTypeIds.CP:
  //         component = CreateAccountVoucherCPComponent;
  //         break;
  //       case VoucherTypeIds.BR:
  //         component = CreateAccountVoucherBRComponent;
  //         break;
  //       case VoucherTypeIds.CR:
  //         component = CreateAccountVoucherCRComponent;
  //         break;
  //       case VoucherTypeIds.PAV:
  //         component = CreateAccountVoucherPAVComponent;
  //         break;
  //       case VoucherTypeIds.PTY:
  //         component = CreateAccountVoucherPTYComponent;
  //         break;
  //       case VoucherTypeIds.JV:
  //         component = CreateAccountVoucherJVComponent;
  //         break;
  //       case VoucherTypeIds.DS:
  //         component = CreateDailyCashComponent;
  //         break;
  //       case VoucherTypeIds.REF:
  //         component = CreateReceiptEntryFormComponent;
  //         break;
  //       case VoucherTypeIds.PEF:
  //         component = CreatePaymentEntryFormComponent;
  //         break;
  //       case VoucherTypeIds.PAPF:
  //         component = CreatePaymentApprovalFormComponent;
  //         break;
  //       case VoucherTypeIds.PAF:
  //         component = CreatePaymentAuthorizationFormComponent;
  //         break;

  //     case VoucherTypeIds.PO:
  //         component = CreatePOBaseComponent;
  //         break;
  //     case VoucherTypeIds.GRN:
  //         component = CreateGRNBaseComponent;
  //         break;
  //     case VoucherTypeIds.DF:
  //         component = CreateDealFormComponent;
  //         break;
  //     case VoucherTypeIds.PV:
  //         component = CreatePaymentComponent;
  //         break;
  //     case VoucherTypeIds.TP:
  //         component = CreateTripComponent;
  //         break;
  //     }

  //     return component;
  // }

  public static getCreateVoucherRoute(voucherTypeId): string {
    let routeName: string = "";

    switch (voucherTypeId) {
      case VoucherTypeIds.BP:
        routeName = "/voucher/create-account-voucher-bp";
        break;
      case VoucherTypeIds.CP:
        routeName = "/voucher/create-account-voucher-cp";
        break;
      case VoucherTypeIds.BR:
        routeName = "/voucher/create-account-voucher-br";
        break;
      case VoucherTypeIds.CR:
        routeName = "/voucher/create-account-voucher-cr";
        break;
      case VoucherTypeIds.PAV:
        routeName = "/voucher/create-account-voucher-pav";
        break;
      case VoucherTypeIds.PTY:
        routeName = "/voucher/create-account-voucher-pty";
        break;
      case VoucherTypeIds.JV:
        routeName = "/voucher/create-account-voucher-jv";
        break;
      case VoucherTypeIds.DS:
        routeName = "/voucher/create-daily-sheet";
        break;
      case VoucherTypeIds.REF:
        routeName = "/voucher/create-receipt-entry-form";
        break;
      case VoucherTypeIds.PEF:
        routeName = "/voucher/create-payment-entry-form";
        break;
      case VoucherTypeIds.PAPF:
        routeName = "/voucher/create-payment-approval-form";
        break;
      case VoucherTypeIds.PAF:
        routeName = "/voucher/create-payment-authorization-form";
        break;
      case VoucherTypeIds.PO:
        routeName = "/inventory/create-purchase-order";
        break;
      case VoucherTypeIds.GRN:
        routeName = "/inventory/create-grn";
        break;
      case VoucherTypeIds.DF:
        routeName = "/voucher/create-deal-form";
        break;
      case VoucherTypeIds.PV:
        routeName = "/oms/create-payment";
        break;
      case VoucherTypeIds.TP:
        routeName = "/oms/create-trip";
        break;
    }

    return routeName;
  }

  public static getManageVoucherRoute(voucherTypeId): string {
    let routeName: string = "";

    switch (voucherTypeId) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 7:
      case 8:
      case 9:
        routeName = "/voucher/manage-account-voucher";
        break;
      case 6:
        routeName = "/voucher/manage-daily-sheet";
        break;
      case 21:
        routeName = "/voucher/manage-receipt-entry-form";
        break;
      case 25:
        routeName = "/voucher/manage-payment-entry-form";
        break;
      case 26:
        routeName = "/voucher/manage-payment-approval-form";
        break;
      case 27:
        routeName = "/voucher/manage-payment-authorization-form";
        break;
      case 57:
        routeName = "/inventory/manage-purchase-order";
        break;
      case 59:
        routeName = "/inventory/manage-grn";
        break;
      case 112:
        routeName = "/voucher/manage-deal-form";
        break;
      case 122:
        routeName = "/oms/manage-payment";
        break;
      case 123:
        routeName = "/oms/manage-trip";
        break;
    }

    return routeName;
  }

  public static getIdFieldName(voucherTypeId): string {
    let idFieldName: string = "";

    switch (voucherTypeId) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 7:
      case 9:
      case 8:
      case 6:
        idFieldName = "AccVoucherId";
        break;
      case 21:
      case 25:
      case 26:
        idFieldName = "PEFormId";
        break;
      case 27:
        idFieldName = "PAFormId";
        break;
      case 57:
        idFieldName = "POId";
        break;
      case 59:
        idFieldName = "GRNId";
        break;
      case 112:
      // routeName = routeName + 'create-deal-form';
      // break;
      case 122:
        idFieldName = "PaymentOMSId";
        break;
      case 123:
        idFieldName = "TripId";
        break;
    }

    return idFieldName;
  }

  // CommonData.goToVoucher(this.route, this.selectedVoucherTypeId,voucher.POId, FormModes.UPDATE);

  public static goToVoucher(route, voucherTypeId, recordId, mode = 1): void {
    let idFieldName = CommonData.getIdFieldName(voucherTypeId);
    let paramObject = {};
    paramObject[idFieldName] = recordId;
    paramObject["Mode"] = mode;
    route.navigate([
      CommonData.getCreateVoucherRoute(voucherTypeId),
      paramObject
    ]);
  }

  public static getReportToMethodList() {
    const list = [{ MethodName: "Direct" }, { MethodName: "Indirect" }];

    return list;
  }

  public static getNamePrefixList() {
    return ["Dr.", "Mr.", "Ms.", "Mrs.", "Engr."];

    // return [
    //     {label:"Mr.", value:"Mr."},
    //     {label:"Mrs.", value:"Mrs."},
    //     {label:"Ms.", value:"Ms."},
    //     {label:"Engr.", value:"Engr."},
    //     {label:"Dr.", value:"Dr."},
    // ]
  }

  public static getLocationLevels() {
    const locationLevels = [];
    for (const key in LocationLevels) {
      if (typeof LocationLevels[key] === "number") {
        locationLevels.push(parseInt(LocationLevels[key]));
      }
    }
    return locationLevels;
  }

  public static getAccessLevels() {
    const accessLevels = [];
    for (const key in AccessLevels) {
      if (typeof AccessLevels[key] === "number") {
        accessLevels.push(parseInt(AccessLevels[key]));
      }
    }
    return accessLevels;
  }

  public static getAccessLevelNames() {
    const accessLevels = [];
    for (const key in AccessLevels) {
      if (typeof AccessLevels[key] === "number") {
        accessLevels.push(AccessLevels[parseInt(AccessLevels[key])]);
      }
    }
    return accessLevels;
  }

  // Customer and user setting  starts here

  public static setCurrentUser(currentUser) {  // not used in this project , Customer is used
    this.localStorage.setItem("CurrentUser", JSON.stringify(currentUser));
    // sessionStorage.setItem("CurrentUser", JSON.stringify(currentUser));
    return;
  }

  public static setCurrentCustomer(currentCustomer) {
    // sessionStorage.setItem("CurrentCustomer", JSON.stringify(currentCustomer));
    this.localStorage.setItem("CurrentCustomer", JSON.stringify(currentCustomer));
    return;
  }

  public static removeCurrentUser() {
    // sessionStorage.removeItem("CurrentCustomer");
    this.localStorage.removeItem("CurrentUser");
  }

  public static removeCurrentCustomer() {
    // sessionStorage.removeItem("CurrentCustomer");
    this.localStorage.removeItem("CurrentCustomer");
  }

  
  public static setCurrentCart(currentCart) {
    this.localStorage.setItem("CurrentCart", JSON.stringify(currentCart));
    return;
  }

  public static getCurrentCart(): Cart {
    if (!this.localStorage.getItem('CurrentCart')) {
      return new Cart();
    }
    return JSON.parse(this.localStorage.getItem('CurrentCart'));
  }

  public static removeCurrentCart() {
    this.localStorage.removeItem("CurrentCart");
  }

  public static setCurrentToken(currentToken) {
    // sessionStorage.setItem("CurrentToken", currentToken);
    this.localStorage.setItem("CurrentToken", currentToken);
  }

  public static removeCurrentToken() {
    // sessionStorage.removeItem("CurrentToken");
    this.localStorage.removeItem("CurrentToken");
  }

  public static getCurrentToken(): string {
    // return this.getSessionVariable("CurrentToken");
    return this.getLocalVariable("CurrentToken");
  }

  

  public static getCurrentUser(router: Router = null): SystemUser {
    const currentUser = this.getLocalVariable("CurrentUser");
    // const currentUser = this.getSessionVariable("CurrentUser");
    if (!currentUser) {
      router.navigate(["/login"]);
    }
    const user: SystemUser = new SystemUser(JSON.parse(currentUser || "{}"));
    return user;
  }

  public static getCurrentCustomer(router: Router = null): Customer {
    const currentCustomer = this.getLocalVariable("CurrentCustomer");
    // const currentCustomer = this.getSessionVariable("CurrentCustomer");
    if (!currentCustomer) {
        return;
    }
    const customer: Customer = new Customer(JSON.parse(currentCustomer));
    return customer;
  }

  public static clearLocalStorage(router?: Router) {
    this.localStorage.clear();
    return;
  }

  public static clearSessionStorage(router?: Router) {
    sessionStorage.clear();
    return;
  }

  // uset and customer setting ends here.

  public static setCurrentBusinessEntity(businessEntity: BusinessEntity) {
    sessionStorage.setItem(
      "CurrentBusinessEntity",
      JSON.stringify(businessEntity)
    );
  }
  public static setCurrentLocation(location: Location) {
    sessionStorage.setItem("CurrentLocation", JSON.stringify(location));
  }

  public static setLocationList(locationList: any[]) {
    sessionStorage.setItem("LocationList", JSON.stringify(locationList));
  }
  public static setMenuList(menuList: any[]) {
    sessionStorage.setItem("MenuList", JSON.stringify(menuList));
  }
  public static setSystemAccessFeatureList(
    systemAccessFeatureList: SystemAccessFeature[]
  ) {
    sessionStorage.setItem(
      "SystemAccessFeatureList",
      JSON.stringify(systemAccessFeatureList)
    );
  }
  public static setSystemRoleList(systemRoleList: SystemRole[]) {
    sessionStorage.setItem("SystemRoleList", JSON.stringify(systemRoleList));
  }
  public static setSystemSettingList(systemSettingList: SystemSetting[]) {
    sessionStorage.setItem(
      "SystemSettingList",
      JSON.stringify(systemSettingList)
    );
  }

  public static getSessionVariable(variableName, checkSession = true): string {
    if (!sessionStorage.getItem(variableName)) {
      // alert("No " + variableName + " Found");
      return "";
    }

    const value: string = sessionStorage.getItem(variableName);
    return value;
  }

  public static getLocalVariable(variableName, checkLocal = true): string {
    if (!this.localStorage.getItem(variableName)) {
      // alert("No " + variableName + " Found");
      return "";
    }

    const value: string = this.localStorage.getItem(variableName);
    return value;
  }

  public static getCurrentBusinessEntity(): BusinessEntity {
    const currentBusinessEntity = CommonData.getSessionVariable(
      "CurrentBusinessEntity"
    );
    // console.log(currentBusinessEntity);
    return new BusinessEntity(JSON.parse(currentBusinessEntity));
  }
  public static getCurrentLocation(router: Router = null): Location {
    const currentLocation = CommonData.getSessionVariable("CurrentLocation");
    return new Location(JSON.parse(currentLocation || "{}"));
  }

  public static getMenuList(): any[] {
    return JSON.parse(CommonData.getSessionVariable("MenuList"));
  }
  public static getLocationList(): Location[] {
    return JSON.parse(CommonData.getSessionVariable("LocationList"));
  }

  public static getSystemAccessFeatureList(): SystemAccessFeature[] {
    const systemAccessFeatureList: SystemAccessFeature[] = [];
    const result = JSON.parse(
      CommonData.getSessionVariable("SystemAccessFeatureList")
    );
    if (result && result.length > 0) {
      result.forEach(element => {
        systemAccessFeatureList.push(new SystemAccessFeature(element));
      });
    }
    return systemAccessFeatureList;
  }

  public static getSystemRoleList(): SystemRole[] {
    const systemRoleList: SystemRole[] = [];
    const result = JSON.parse(CommonData.getSessionVariable("SystemRoleList"));
    if (result && result.length > 0) {
      result.forEach(element => {
        systemRoleList.push(new SystemRole(element));
      });
    }
    return systemRoleList;
  }

  public static getSystemSettingList(): SystemSetting[] {
    const systemSettingList: SystemSetting[] = [];
    const result = JSON.parse(
      CommonData.getSessionVariable("SystemSettingList")
    );
    if (result && result.length > 0) {
      result.forEach(element => {
        systemSettingList.push(new SystemSetting(element));
      });
    }
    return systemSettingList;
  }

  

  public static isRoleExists(roleId: number) {
    // if(this.SystemRoleList && this.SystemRoleList.find((x) => x.DI_SYS_ROLE_ID === roleId)){
    //     return true;
    // }
    const systemRoleList = this.getSystemRoleList();
    if (systemRoleList && systemRoleList.find(x => x.SystemRoleId === roleId)) {
      return true;
    }

    return false;
  }

  public static getSetting(settingName: string) {
    const systemSettingList = this.getSystemSettingList();
    if (systemSettingList) {
      const syssetting = systemSettingList.find(
        x => x.SystemSettingName === settingName
      );
      if (syssetting) {
        return syssetting.SystemSettingDefaultValue;
      }
    }
    // if(this.SystemSettingList){
    //     return this.SystemSettingList.find((x) => x.DI_SYS_SETTING_NAME === settingName);
    // }

    return null;
  }

  public static getDefaultCurrencyId(): number {
    const setting = CommonData.getSetting("Default Currency");
    if (setting) {
      return parseInt(setting);
    } else {
      return null;
    }
  }

  public static getDefaultRegionId(): number {
    return 1;
  }

  public static getDefaultCountryId(): number {
    return 1;
  }
  public static getDefaultCityId(): number {
    return 1;
  }
  public static getDefaultNationalityId(): number {
    return 2;
  }

  public static getOrderStatusList(): SelectItem[] {
    let orderStatusList: SelectItem[] = [
      { label: "Placed", value: OrderStatusIds.Placed },
      { label: "Under Process", value: OrderStatusIds.UnderProcessed },
      { label: "Ready", value: OrderStatusIds.Ready },
      { label: "In Transit", value: OrderStatusIds.InTransit },
      { label: "In Dispute", value: OrderStatusIds.InDispute },
      { label: "Complete", value: OrderStatusIds.Completed },
      { label: "Canceled", value: OrderStatusIds.Canceled },
    ];

    return orderStatusList;
  }

  public static getShippingCost (cart: Cart) {
    let grandTotal = 0;
    if (cart.Detail && cart.Detail.length > 0) {
      cart.Detail.forEach(Item => {
        const subTotal = Item.CartDetailUnitCost * Item.CartDetailQTY;
        grandTotal = grandTotal + subTotal;
      });
    }
    return grandTotal > 3000 ? 0 : 200;  
  }


  public static isValidEmail(mail) {
    var mailformat = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
    if(mail.match(mailformat)){
      return true;
    }
      return false;
  }

}

export enum MOP {
  CASH = 3,
  JazzCash = 4,
  // CREDIT = 2,
  // PDC = 9
  BANK = 10,
}

export enum LOB {
  HBL = 1,
  ABL = 2,
  BOP = 3
}

export enum PDCStatus {
  PENDING = 1,
  CLEARED = 2,
  VOID = 5
}

export enum FormModes {
  DISPLAY = 1,
  CREATE = 2,
  UPDATE = 3,
  GENERATE = 5,
  CHECKUPDATE = 6,
  APPROVEUPDATE = 9
}

export enum VoucherTypeIds {
  BP = 1,
  CP = 2,
  BR = 3,
  CR = 4,
  DS = 6,
  PAV = 7,
  JV = 8,
  PTY = 9,
  R = 11,
  P = 12,
  J = 13,
  REF = 21,
  PEF = 25,
  PAPF = 26,
  PAF = 27,

  PR = 55,
  PO = 57,
  GRN = 59,

  DF = 112,
  PV = 122,
  TP = 123
}

export enum AccVoucherChildEntryTypes {
  Cash = 1,
  Bank = 2,
  Adjustment = 3
}

export enum AccountHeadTypes {
  BANK = 1,
  CASH = 2,
  OTHER_CURRENT_ASSET = 3,
  OTHER_CURRENT_LIABILITY = 4,
  EQUITY = 5,
  INCOME = 6,
  EXPENSE = 7
}

export enum LocationLevels {
  // ROOT: null,
  PMU = 1,
  RMU = 2,
  DMU = 3,
  HF = 4
}

export enum AccessLevels {
  /*ANY	=	0,*/
  VIEW = 1,
  CREATE = 2,
  EDIT = 3,
  DELETE = 4,
  REVIEW = 5,
  APPROVE = 6,
  POST = 7,
  PRINT = 8,
  REMOVEPOST = 9,
  VIEWAFTERPOST = 10
}
export enum OrderTypeIds {
  HomeDelivery = 1,
  TakeAway = 4,
}


export enum OrderStatusIds {
  Placed = 1, // checkout
  UnderProcessed = 8,
  Ready = 12,
  InTransit = 16,
  InDispute = 20,
  Completed = 30,
  // Hold = 41,
  Canceled = 42,
}
