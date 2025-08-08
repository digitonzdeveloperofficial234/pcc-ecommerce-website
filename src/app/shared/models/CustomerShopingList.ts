import { BaseModel } from "./BaseModel";
import { STField } from "../utility/STField";
import { CustomerShopingListDetail } from "./CustomerShopingListDetail";
import { OrderTypeIds } from "../../services/CommonData.service";
import { Customer } from "./Customer";

export class CustomerShopingList extends BaseModel {
  public CustomerShopingListId: number;
  public CustomerShopingListNo: string;
  public CustomerShopingListReferenceNo: string;
  public CustomerShopingListOrderId: number;
  public CustomerShopingListDate: Date;
  public CustomerShopingListType: OrderTypeIds;
  public CustomerShopingListCustomerId: number;
  public CustomerShopingListCurrencyId: number;
  public CustomerShopingListBaseCurrencyId: number;
  public CustomerShopingListCurrencyTransDetailId: number;
  public CustomerShopingListCurrencyRate: number;
  public CustomerShopingListQTYTotal: number;
  public CustomerShopingListCostTotal: number;
  public CustomerShopingListTaxTotal: number;
  public CustomerShopingListNetAmountTotal: number;
  public CustomerShopingListPreparedBy: number;
  public CustomerShopingListPreparedDate: Date;
  public CustomerShopingListCheckedBy: number;
  public CustomerShopingListCheckedDate: Date;
  public CustomerShopingListApprovedBy: number;
  public CustomerShopingListApprovedDate: Date;
  public CustomerShopingListIsCustomerShopingListst: boolean;
  public CustomerShopingListIsGenerated: boolean;
  public CustomerShopingListSourceId: number;
  public CustomerShopingListSourceTypeId: number;
  public CustomerShopingListSourceNo: string;
  public CustomerShopingListCarriageType: string;
  public CustomerShopingListCarriageId: number;
  public CustomerShopingListCarriageCode: string;
  public CustomerShopingListItemTypeId: number;
  public CustomerShopingListMOPId: number;
  public CustomerShopingListDeliveryInstructions: string;
  public CustomerShopingListDeliveryAddress1: string;
  public CustomerShopingListDeliveryAddress2: string;
  public CustomerShopingListDeliveryAddress3: string;
  public CustomerShopingListDeliveryCity: string;
  public CustomerShopingListDeliveryAreaId: number;
  public CustomerShopingListDeliveryCountry: string;
  public CustomerShopingListDeliveryPostalCode: string;
  public CustomerShopingListDeliveryContactPerson: string;
  public CustomerShopingListDeliveryPhone1: string;
  public CustomerShopingListDeliveryPhone2: string;
  public CustomerShopingListLocationId: number;
  public CustomerShopingListAddBy: number;
  public CustomerShopingListAddTime: Date;
  public CustomerShopingListEditBy: number;
  public CustomerShopingListEditTime: Date;

  public CustomerShopingListShippingCost: number; // added by awais
  public Detail: CustomerShopingListDetail[];
  public DetailItemList: string = ""; // TODO //
  public Customer: Customer;
  public CustomerName = "";
  public CustomerMobile = "";
  public CustomerAddress = "";

  constructor(obj?: any) {
    super(obj);
    this.initialize(obj);
  }

  initialize(obj) {
    this.CustomerShopingListId = (obj && obj.CustomerShopingListId) || null;
    this.CustomerShopingListNo = (obj && obj.CustomerShopingListNo) || null;
    this.CustomerShopingListOrderId = obj && obj.CustomerShopingListOrderId || null;

    this.CustomerShopingListReferenceNo =
      (obj && obj.CustomerShopingListReferenceNo) || null;
    this.CustomerShopingListDate =
      (obj &&
        obj.CustomerShopingListDate &&
        new Date(obj.CustomerShopingListDate)) ||
      null;
    this.CustomerShopingListType = (obj && obj.CustomerShopingListType) || null;
    this.CustomerShopingListCustomerId =
      (obj && obj.CustomerShopingListCustomerId) || null;
    this.CustomerShopingListCurrencyId =
      (obj && obj.CustomerShopingListCurrencyId) || null;
    this.CustomerShopingListBaseCurrencyId =
      (obj && obj.CustomerShopingListBaseCurrencyId) || null;
    this.CustomerShopingListCurrencyTransDetailId =
      (obj && obj.CustomerShopingListCurrencyTransDetailId) || null;
    this.CustomerShopingListCurrencyRate =
      (obj && obj.CustomerShopingListCurrencyRate) || null;
    this.CustomerShopingListQTYTotal =
      (obj && obj.CustomerShopingListQTYTotal) || null;
    this.CustomerShopingListCostTotal =
      (obj && obj.CustomerShopingListCostTotal) || null;
    this.CustomerShopingListTaxTotal =
      (obj && obj.CustomerShopingListTaxTotal) || null;
    this.CustomerShopingListNetAmountTotal =
      (obj && obj.CustomerShopingListNetAmountTotal) || null;
    this.CustomerShopingListPreparedBy =
      (obj && obj.CustomerShopingListPreparedBy) || null;
    this.CustomerShopingListPreparedDate =
      (obj &&
        obj.CustomerShopingListPreparedDate &&
        new Date(obj.CustomerShopingListPreparedDate)) ||
      null;
    this.CustomerShopingListCheckedBy =
      (obj && obj.CustomerShopingListCheckedBy) || null;
    this.CustomerShopingListCheckedDate =
      (obj &&
        obj.CustomerShopingListCheckedDate &&
        new Date(obj.CustomerShopingListCheckedDate)) ||
      null;
    this.CustomerShopingListApprovedBy =
      (obj && obj.CustomerShopingListApprovedBy) || null;
    this.CustomerShopingListApprovedDate =
      (obj &&
        obj.CustomerShopingListApprovedDate &&
        new Date(obj.CustomerShopingListApprovedDate)) ||
      null;
    this.CustomerShopingListIsCustomerShopingListst =
      (obj && obj.CustomerShopingListIsCustomerShopingListst == 1) || false;
    this.CustomerShopingListIsGenerated =
      (obj && obj.CustomerShopingListIsGenerated == 1) || false;
    this.CustomerShopingListSourceId =
      (obj && obj.CustomerShopingListSourceId) || null;
    this.CustomerShopingListSourceTypeId =
      (obj && obj.CustomerShopingListSourceTypeId) || null;
    this.CustomerShopingListSourceNo =
      (obj && obj.CustomerShopingListSourceNo) || null;
    this.CustomerShopingListCarriageType =
      (obj && obj.CustomerShopingListCarriageType) || null;
    this.CustomerShopingListCarriageId =
      (obj && obj.CustomerShopingListCarriageId) || null;
    this.CustomerShopingListCarriageCode =
      (obj && obj.CustomerShopingListCarriageCode) || null;
    this.CustomerShopingListItemTypeId =
      (obj && obj.CustomerShopingListItemTypeId) || null;
    this.CustomerShopingListMOPId =
      (obj && obj.CustomerShopingListMOPId) || null;
    this.CustomerShopingListDeliveryInstructions =
      (obj && obj.CustomerShopingListDeliveryInstructions) || null;
    this.CustomerShopingListDeliveryAddress1 =
      (obj && obj.CustomerShopingListDeliveryAddress1) || null;
    this.CustomerShopingListDeliveryAddress2 =
      (obj && obj.CustomerShopingListDeliveryAddress2) || null;
    this.CustomerShopingListDeliveryAddress3 =
      (obj && obj.CustomerShopingListDeliveryAddress3) || null;
    this.CustomerShopingListDeliveryCity =
      (obj && obj.CustomerShopingListDeliveryCity) || null;
    this.CustomerShopingListDeliveryAreaId = (obj && obj.CustomerShopingListDeliveryAreaId) || null;  
    this.CustomerShopingListDeliveryCountry =
      (obj && obj.CustomerShopingListDeliveryCountry) || null;
    this.CustomerShopingListDeliveryPostalCode =
      (obj && obj.CustomerShopingListDeliveryPostalCode) || null;
    this.CustomerShopingListDeliveryContactPerson =
      (obj && obj.CustomerShopingListDeliveryContactPerson) || null;
    this.CustomerShopingListDeliveryPhone1 =
      (obj && obj.CustomerShopingListDeliveryPhone1) || null;
    this.CustomerShopingListDeliveryPhone2 =
      (obj && obj.CustomerShopingListDeliveryPhone2) || null;
    this.CustomerShopingListLocationId =
      (obj && obj.CustomerShopingListLocationId) || null;
    this.CustomerShopingListAddBy =
      (obj && obj.CustomerShopingListAddBy) || null;
    this.CustomerShopingListAddTime =
      (obj &&
        obj.CustomerShopingListAddTime &&
        new Date(obj.CustomerShopingListAddTime)) ||
      null;
    this.CustomerShopingListEditBy =
      (obj && obj.CustomerShopingListEditBy) || null;
    this.CustomerShopingListEditTime =
      (obj &&
        obj.CustomerShopingListEditTime &&
        new Date(obj.CustomerShopingListEditTime)) ||
      null;

    this.Detail =
      (obj &&
        obj.Detail &&
        CustomerShopingListDetail.bodyToObjectArray(obj.Detail)) ||
      [];

    this.CustomerShopingListShippingCost =
      (obj && obj.CustomerShopingListShippingCost) || null;

    if (this.Detail && this.Detail.length > 0) {
      this.Detail.forEach((x) => {
        this.DetailItemList += x.CustomerShopingListDetailItem;
      });
    }

    this.Customer =
      (obj && obj.Customer && Customer.bodyToObject(obj.Customer)) ||
      new Customer();
    this.CustomerName =
      (obj && obj.Customer && obj.Customer.CustomerName) || null;
    this.CustomerMobile = this.Customer.CustomerPhone1;
    this.CustomerAddress =
      this.Customer.CustomerAddress1 && this.Customer.CustomerAddress2
        ? `${this.Customer.CustomerAddress1}  ${this.Customer.CustomerAddress2}`
        : "";
  }

  getKeyFieldName(): string {
    return "CustomerShopingListId";
  }

  public static bodyToObjectArray(body) {
    var list: CustomerShopingList[] = [];
    for (var i = 0; i < body.length; i++) {
      var customerShopingList = CustomerShopingList.bodyToObject(body[i]);
      list.push(customerShopingList);
    }
    return list;
  }

  public static bodyToObject(res) {
    return new CustomerShopingList(res);
  }

  public getSTFields(): STField[] {
    return [
      new STField("CustomerShopingListNo", "CustomerShopingListNo", true),
      new STField("CustomerShopingListDate", "CustomerShopingListDate", true),
      new STField(
        "CustomerShopingListQTYTotal",
        "CustomerShopingListQTYTotal",
        true
      ),
      new STField(
        "CustomerShopingListCostTotal",
        "CustomerShopingListCostTotal",
        true
      ),
      new STField(
        "CustomerShopingListTaxTotal",
        "CustomerShopingListTaxTotal",
        true
      ),
      new STField(
        "CustomerShopingListNetAmountTotal",
        "CustomerShopingListNetAmountTotal",
        true
      ),
      new STField(
        "CustomerShopingListIsGenerated",
        "CustomerShopingListIsGenerated",
        true
      ),
    ];
  }
}
