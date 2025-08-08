import { BaseModel } from "./BaseModel";
import { STField } from "../utility/STField";
import { CartDetail } from "./CartDetail";

export class Cart extends BaseModel {
  public CartId: number;
  public CartNo: string;
  public CartReferenceNo: string;
  public CartDate: Date;
  public CartType: string;
  public CartTypeId: number;
  public CartCustomerId: number;
  public CartCurrencyId: number;
  public CartBaseCurrencyId: number;
  public CartCurrencyTransDetailId: number;
  public CartCurrencyRate: number;
  public CartQTYTotal: number;
  public CartCostTotal: number;
  public CartTaxTotal: number;
  public CartNetAmountTotal: number;
  public CartPreparedBy: number;
  public CartPreparedDate: Date;
  public CartCheckedBy: number;
  public CartCheckedDate: Date;
  public CartApprovedBy: number;
  public CartApprovedDate: Date;
  public CartIsCartst: boolean;
  public CartIsGenerated: boolean;
  public CartSourceId: number;
  public CartSourceTypeId: number;
  public CartSourceNo: string;
  public CartCarriageType: string;
  public CartCarriageId: number;
  public CartCarriageCode: string;
  public CartItemTypeId: number;
  public CartMOPId: number;
  public CartDeliveryInstructions: string;
  public CartDeliveryAddress1: string;
  public CartDeliveryAddress2: string;
  public CartDeliveryAddress3: string;
  public CartDeliveryCity: string;
  public CartDeliveryCountry: string;
  public CartDeliveryPostalCode: string;
  public CartDeliveryContactPerson: string;
  public CartDeliveryPhone1: string;
  public CartDeliveryPhone2: string;
  public CartLocationId: number;
  public CartAddBy: number;
  public CartAddTime: Date;
  public CartEditBy: number;
  public CartEditTime: Date;

  public CartDeliveryAreaId: number;
  public CartShippingTotal:number;

  public CartShippingMessage:string;

  public Detail: CartDetail[];

  public jazzCashNumber:string;
  public jazzCashCNIC:string;

  constructor(obj?: any) {
    super(obj);
    this.initialize(obj);
  }

  initialize(obj) {
    this.CartId = (obj && obj.CartId) || null;
    this.CartNo = (obj && obj.CartNo) || null;
    this.CartReferenceNo = (obj && obj.CartReferenceNo) || null;
    this.CartDate = (obj && obj.CartDate && new Date(obj.CartDate)) || null;
    this.CartType = (obj && obj.CartType) || null;
    this.CartTypeId = (obj && obj.CartTypeId) || null;
    this.CartCustomerId = (obj && obj.CartCustomerId) || null;
    this.CartCurrencyId = (obj && obj.CartCurrencyId) || null;
    this.CartBaseCurrencyId = (obj && obj.CartBaseCurrencyId) || null;
    this.CartCurrencyTransDetailId =
      (obj && obj.CartCurrencyTransDetailId) || null;
    this.CartCurrencyRate = (obj && obj.CartCurrencyRate) || null;
    this.CartQTYTotal = (obj && obj.CartQTYTotal) || null;
    this.CartCostTotal = (obj && obj.CartCostTotal) || null;
    this.CartTaxTotal = (obj && obj.CartTaxTotal) || null;
    this.CartNetAmountTotal = (obj && obj.CartNetAmountTotal) || null;
    this.CartPreparedBy = (obj && obj.CartPreparedBy) || null;
    this.CartPreparedDate =
      (obj && obj.CartPreparedDate && new Date(obj.CartPreparedDate)) || null;
    this.CartCheckedBy = (obj && obj.CartCheckedBy) || null;
    this.CartCheckedDate =
      (obj && obj.CartCheckedDate && new Date(obj.CartCheckedDate)) || null;
    this.CartApprovedBy = (obj && obj.CartApprovedBy) || null;
    this.CartApprovedDate =
      (obj && obj.CartApprovedDate && new Date(obj.CartApprovedDate)) || null;
    this.CartIsCartst = (obj && obj.CartIsCartst == 1) || false;
    this.CartIsGenerated = (obj && obj.CartIsGenerated == 1) || false;
    this.CartSourceId = (obj && obj.CartSourceId) || null;
    this.CartSourceTypeId = (obj && obj.CartSourceTypeId) || null;
    this.CartSourceNo = (obj && obj.CartSourceNo) || null;
    this.CartCarriageType = (obj && obj.CartCarriageType) || null;
    this.CartCarriageId = (obj && obj.CartCarriageId) || null;
    this.CartCarriageCode = (obj && obj.CartCarriageCode) || null;
    this.CartItemTypeId = (obj && obj.CartItemTypeId) || null;
    this.CartMOPId = (obj && obj.CartMOPId) || null;
    this.CartDeliveryInstructions =
      (obj && obj.CartDeliveryInstructions) || null;
    this.CartDeliveryAddress1 = (obj && obj.CartDeliveryAddress1) || null;
    this.CartDeliveryAddress2 = (obj && obj.CartDeliveryAddress2) || null;
    this.CartDeliveryAddress3 = (obj && obj.CartDeliveryAddress3) || null;
    this.CartDeliveryCity = (obj && obj.CartDeliveryCity) || null;
    this.CartDeliveryCountry = (obj && obj.CartDeliveryCountry) || null;
    this.CartDeliveryPostalCode = (obj && obj.CartDeliveryPostalCode) || null;
    this.CartDeliveryContactPerson =
      (obj && obj.CartDeliveryContactPerson) || null;
    this.CartDeliveryPhone1 = (obj && obj.CartDeliveryPhone1) || null;
    this.CartDeliveryPhone2 = (obj && obj.CartDeliveryPhone2) || null;
    this.CartLocationId = (obj && obj.CartLocationId) || null;
    this.CartAddBy = (obj && obj.CartAddBy) || null;
    this.CartAddTime =
      (obj && obj.CartAddTime && new Date(obj.CartAddTime)) || null;
    this.CartEditBy = (obj && obj.CartEditBy) || null;
    this.CartEditTime =
      (obj && obj.CartEditTime && new Date(obj.CartEditTime)) || null;

    this.CartDeliveryAreaId = (obj && obj.CartDeliveryAreaId) || null;

    this.Detail =
      (obj && obj.Detail && CartDetail.bodyToObjectArray(obj.Detail)) || [];

    this.CartShippingTotal = (obj && obj.CartShippingTotal) || null;

    this.CartShippingMessage = obj && obj.CartShippingMessage || null;

    this.jazzCashNumber = obj && obj.jazzCashNumber || null;
    this.jazzCashCNIC = obj && obj.jazzCashCNIC || null;
      
  }

  getKeyFieldName(): string {
    return "CartId";
  }

  public static bodyToObjectArray(body) {
    var list: Cart[] = [];
    for (var i = 0; i < body.length; i++) {
      var cart = Cart.bodyToObject(body[i]);
      list.push(cart);
    }
    return list;
  }

  public static bodyToObject(res) {
    return new Cart(res);
  }

  public getSTFields(): STField[] {
    return [
      new STField("CartNo", "CartNo", true),
      new STField("CartDate", "CartDate", true),
      new STField("CartQTYTotal", "CartQTYTotal", true),
      new STField("CartCostTotal", "CartCostTotal", true),
      new STField("CartTaxTotal", "CartTaxTotal", true),
      new STField("CartNetAmountTotal", "CartNetAmountTotal", true),
      new STField("CartIsGenerated", "CartIsGenerated", true),
    ];
  }
}
