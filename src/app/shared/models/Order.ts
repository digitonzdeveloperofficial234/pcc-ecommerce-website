import {BaseModel} from './BaseModel';
import { STField } from '../utility/STField';
import { Location, CustomerCompany, Customer, VoucherType, OrderDetail } from '.';
import { OrderStatus } from './OrderStatus';

export class Order extends BaseModel{

   public OrderId:number;
   public OrderNo:string;
   public OrderReferenceNo:string;
   public OrderDate:Date;
   public OrderTime:Date;
   public OrderBusinessEntityId:number;
   public OrderVoucherTypeId: number;
   public OrderLocationId:number;
   public OrderStatusId:number;
   public OrderTypeId:number;
   public OrderCustomerId:number;
   public OrderCurrencyId:number;
   public OrderBaseCurrencyId:number;
   public OrderCurrencyTransDetailId:number;
   public OrderCurrencyRate:number;
   public OrderQTYTotal:number;
   public OrderCostTotal:number;
   public OrderTaxTotal:number;
   public OrderShippingTotal:number;
   
   public OrderNetAmountTotal:number;
   public OrderPreparedBy:number;
   public OrderPreparedDate:Date;
   public OrderCheckedBy:number;
   public OrderCheckedDate:Date;
   public OrderApprovedBy:number;
   public OrderApprovedDate:Date;
   public OrderIsGenerated:boolean;
   public OrderSourceId:number;
   public OrderSourceTypeId:number;
   public OrderSourceNo:string;
   public OrderCarriageType:string;
   public OrderCarriageId:number;
   public OrderCarriageCode:string;
   public OrderItemTypeId:number;
   public OrderMOPId:number;
   public OrderDeliveryInstructions:string;
   public OrderDeliveryAddress1:string;
   public OrderDeliveryAddress2:string;
   public OrderDeliveryAddress3:string;
   public OrderDeliveryCity:string;
   public OrderDeliveryCountry:string;
   public OrderDeliveryPostalCode:string;
   public OrderDeliveryContactPerson:string;
   public OrderDeliveryPhone1:string;
   public OrderDeliveryPhone2:string;

    public OrderPlacedBy:number;
    public OrderPlacedTime:Date;
    public OrderUnderProcessedBy:number;
    public OrderUnderProcessedTime:Date;
    public OrderReadyBy:number;
    public OrderReadyTime:Date;
    public OrderInTransitBy:number;
    public OrderInTransitTime:Date;
    public OrderInDisputeBy:number;
    public OrderInDisputeTime:Date;
    public OrderCompletedBy:number;
    public OrderCompletedTime:Date;
    public OrderHoldBy:number;
    public OrderHoldTime:Date;
    public OrderHoldReason:string;
    public OrderCanceledBy:number;
    public OrderCanceledTime:Date;
    public OrderCancelReason:string;

    // public CurrentOrderStatus: 
    public OrderIsPost:boolean;

   public OrderAddBy:number;
   public OrderAddTime:Date;
   public OrderEditBy:number;
   public OrderEditTime:Date;


   public CustomerCompany: CustomerCompany;
   public Detail: OrderDetail[];
   public Customer: Customer;
   
   VoucherType: VoucherType;
   Location: Location;

   
   public OrderGrossAmount: number;
   public OrderNetAmount: number;

   public OrderIsDiscountInPercentage: boolean;
  OrderStatus: OrderStatus;
 


constructor(obj?: any){
        super(obj);
        this.initialize(obj);
    }

    initialize(obj){
       this.OrderId = obj && obj.OrderId || null;
       this.OrderNo = obj && obj.OrderNo || null;
       this.OrderReferenceNo = obj && obj.OrderReferenceNo || null;
       this.OrderDate = obj && obj.OrderDate && new Date(obj.OrderDate) || null;
       this.OrderTime = obj && obj.OrderTime && new Date(obj.OrderTime) || null;
   
       this.OrderBusinessEntityId = obj && obj.OrderBusinessEntityId || null;
       this.OrderLocationId = obj && obj.OrderLocationId || null;
       this.OrderVoucherTypeId = obj && obj.OrderVoucherTypeId || null;

       this.OrderStatusId = obj && obj.OrderStatusId || null;
       this.OrderTypeId = obj && obj.OrderTypeId || null;
       this.OrderCustomerId = obj && obj.OrderCustomerId || null;
       this.OrderCurrencyId = obj && obj.OrderCurrencyId || null;
       this.OrderBaseCurrencyId = obj && obj.OrderBaseCurrencyId || null;
       this.OrderCurrencyTransDetailId = obj && obj.OrderCurrencyTransDetailId || null;
       this.OrderCurrencyRate = obj && obj.OrderCurrencyRate || null;
       this.OrderQTYTotal = obj && obj.OrderQTYTotal || null;
       this.OrderCostTotal = obj && obj.OrderCostTotal || null;
       this.OrderTaxTotal = obj && obj.OrderTaxTotal || null;
       this.OrderShippingTotal = obj && obj.OrderShippingTotal || null;
       
       this.OrderNetAmountTotal = obj && obj.OrderNetAmountTotal || null;
       this.OrderPreparedBy = obj && obj.OrderPreparedBy || null;
       this.OrderPreparedDate = obj && obj.OrderPreparedDate && new Date(obj.OrderPreparedDate) || null;
       this.OrderCheckedBy = obj && obj.OrderCheckedBy || null;
       this.OrderCheckedDate = obj && obj.OrderCheckedDate && new Date(obj.OrderCheckedDate) || null;
       this.OrderApprovedBy = obj && obj.OrderApprovedBy || null;
       this.OrderApprovedDate = obj && obj.OrderApprovedDate && new Date(obj.OrderApprovedDate) || null;
       this.OrderIsGenerated = obj && obj.OrderIsGenerated == 1 || false;
       this.OrderSourceId = obj && obj.OrderSourceId || null;
       this.OrderSourceTypeId = obj && obj.OrderSourceTypeId || null;
       this.OrderSourceNo = obj && obj.OrderSourceNo || null;
       this.OrderCarriageType = obj && obj.OrderCarriageType || null;
       this.OrderCarriageId = obj && obj.OrderCarriageId || null;
       this.OrderCarriageCode = obj && obj.OrderCarriageCode || null;
       this.OrderItemTypeId = obj && obj.OrderItemTypeId || null;
       this.OrderMOPId = obj && obj.OrderMOPId || null;
       this.OrderDeliveryInstructions = obj && obj.OrderDeliveryInstructions || null;
       this.OrderDeliveryAddress1 = obj && obj.OrderDeliveryAddress1 || null;
       this.OrderDeliveryAddress2 = obj && obj.OrderDeliveryAddress2 || null;
       this.OrderDeliveryAddress3 = obj && obj.OrderDeliveryAddress3 || null;
       this.OrderDeliveryCity = obj && obj.OrderDeliveryCity || null;
       this.OrderDeliveryCountry = obj && obj.OrderDeliveryCountry || null;
       this.OrderDeliveryPostalCode = obj && obj.OrderDeliveryPostalCode || null;
       this.OrderDeliveryContactPerson = obj && obj.OrderDeliveryContactPerson || null;
       this.OrderDeliveryPhone1 = obj && obj.OrderDeliveryPhone1 || null;
       this.OrderDeliveryPhone2 = obj && obj.OrderDeliveryPhone2 || null;

       this.OrderPlacedBy = obj && obj.OrderPlacedBy || null;
        this.OrderPlacedTime = obj && obj.OrderPlacedTime && new Date(obj.OrderPlacedTime) || null;
        this.OrderUnderProcessedBy = obj && obj.OrderUnderProcessedBy || null;
        this.OrderUnderProcessedTime = obj && obj.OrderUnderProcessedTime && new Date(obj.OrderUnderProcessedTime) || null;
        this.OrderReadyBy = obj && obj.OrderReadyBy || null;
        this.OrderReadyTime = obj && obj.OrderReadyTime && new Date(obj.OrderReadyTime) || null;
        this.OrderInTransitBy = obj && obj.OrderInTransitBy || null;
        this.OrderInTransitTime = obj && obj.OrderInTransitTime && new Date(obj.OrderInTransitTime) || null;
        this.OrderInDisputeBy = obj && obj.OrderInDisputeBy || null;
        this.OrderInDisputeTime = obj && obj.OrderInDisputeTime && new Date(obj.OrderInDisputeTime) || null;
        this.OrderCompletedBy = obj && obj.OrderCompletedBy || null;
        this.OrderCompletedTime = obj && obj.OrderCompletedTime && new Date(obj.OrderCompletedTime) || null;
        this.OrderHoldBy = obj && obj.OrderHoldBy || null;
        this.OrderHoldTime = obj && obj.OrderHoldTime && new Date(obj.OrderHoldTime) || null;
        this.OrderHoldReason = obj && obj.OrderHoldReason || null;
        this.OrderCanceledBy = obj && obj.OrderCanceledBy || null;
        this.OrderCanceledTime = obj && obj.OrderCanceledTime && new Date(obj.OrderCanceledTime) || null;
        this.OrderCancelReason = obj && obj.OrderCancelReason || null;
        this.OrderIsPost = obj && obj.OrderIsPost == 1 || false;

       this.OrderAddBy = obj && obj.OrderAddBy || null;
       this.OrderAddTime = obj && obj.OrderAddTime && new Date(obj.OrderAddTime) || null;
       this.OrderEditBy = obj && obj.OrderEditBy || null;
       this.OrderEditTime = obj && obj.OrderEditTime && new Date(obj.OrderEditTime) || null;


       this.Detail = obj && (obj.Detail ? OrderDetail.bodyToObjectArray(obj.Detail) : []) || [];
       this.Customer = obj && (obj.Customer ? Customer.bodyToObject(obj.Customer) : null) || null;
       this.VoucherType = obj && obj.VoucherType && VoucherType.bodyToObject(obj.VoucherType) || null;
       this.Location = obj && obj.Location && Location.bodyToObject(obj.Location) || null;
   
    //    this.PermissionInfo = obj && obj.PermissionInfo && PermissionInfo.bodyToObject(obj.PermissionInfo) || null;

}

    getKeyFieldName():string{
        return "OrderId";
    }


    public static bodyToObjectArray(body){
        var list:Order[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var order = Order.bodyToObject(body[i]);
            list.push(order);
        }
        return list;
    }

    public static bodyToObject(res){
        return new Order(res);
    }
    
    
    public getSTFields():STField[]{
        return [
             new STField("OrderNo", "OrderNo", true),
             new STField("OrderDate", "OrderDate", true),
             new STField("OrderTime", "OrderTime", true),
             new STField("OrderQTYTotal", "OrderQTYTotal", true),
             new STField("OrderCostTotal", "OrderCostTotal", true),
             new STField("OrderTaxTotal", "OrderTaxTotal", true),
             new STField("OrderNetAmountTotal", "OrderNetAmountTotal", true),
             new STField("OrderIsGenerated", "OrderIsGenerated", true),

        ]

    }    

    getLocationId() {
        return this.OrderLocationId;
    }

    getNewDetailInstance(){
        return new OrderDetail()
    }
    
    calculate() {
        return 0;
    }
    
}

