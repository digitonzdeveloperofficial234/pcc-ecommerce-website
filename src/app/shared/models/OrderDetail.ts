import {BaseModel} from './BaseModel';
import { STField } from '../utility/STField';
import { Order } from './Order';
import { Item } from './Item';

export class OrderDetail extends BaseModel{

   public OrderDetailId:number;
   public OrderDetailOrderId:number;
   public OrderDetailSerialNo:number;
   public OrderDetailItemId:number;
   public OrderDetailItemCode:string;
   public OrderDetailItemParticulars:string;
   public OrderDetailNarration:string;
   public OrderDetailBrandId:number;
   public OrderDetailBrandCode:string;
   public OrderDetailBrandName:string;
   public OrderDetailManufacturerId:number;
   public OrderDetailManufacturerCode:string;
   public OrderDetailManufacturerName:string;
   public OrderDetailReference:string;
   public OrderDetailQTY:number;
   public OrderDetailQTYMeasuringUnit:number;
   public OrderDetailItemPackingUnit:string;
   public OrderDetailItemPacking:number;
   public OrderDetailItemPackOf:number;
   public OrderDetailItemPackedUnit:string;
   public OrderDetailItemMeasuringUnit:string;
   public OrderDetailFormSize:string;
   public OrderDetailQuality:string;
   public OrderDetailUnitCost:number;
   public OrderDetailTotalAmount:number;
   public OrderDetailShippingCost:number;
   public OrderDetailShippingEstimatedMinutes:number;
   public OrderDetailNetAmount:number;
   public OrderDetailReviewRating: number;
   public OrderDetailRaviewComments: number;
   public OrderDetailReviewAsAnonymous: boolean;
   public OrderDetailAddBy:number;
   public OrderDetailAddTime:Date;
   public OrderDetailEditBy:number;
   public OrderDetailEditTime:Date;

   public Order: Order;
   public Item: Item;

constructor(obj?: any){
        super(obj);
        this.initialize(obj);
    }

    initialize(obj){
       this.OrderDetailId = obj && obj.OrderDetailId || null;
       this.OrderDetailOrderId = obj && obj.OrderDetailOrderId || null;
       this.OrderDetailSerialNo = obj && obj.OrderDetailSerialNo || null;
       this.OrderDetailItemId = obj && obj.OrderDetailItemId || null;
       this.OrderDetailItemCode = obj && obj.OrderDetailItemCode || null;
       this.OrderDetailItemParticulars = obj && obj.OrderDetailItemParticulars || null;
       this.OrderDetailNarration = obj && obj.OrderDetailNarration || null;
       this.OrderDetailBrandId = obj && obj.OrderDetailBrandId || null;
       this.OrderDetailBrandCode = obj && obj.OrderDetailBrandCode || null;
       this.OrderDetailBrandName = obj && obj.OrderDetailBrandName || null;
       this.OrderDetailManufacturerId = obj && obj.OrderDetailManufacturerId || null;
       this.OrderDetailManufacturerCode = obj && obj.OrderDetailManufacturerCode || null;
       this.OrderDetailManufacturerName = obj && obj.OrderDetailManufacturerName || null;
       this.OrderDetailReference = obj && obj.OrderDetailReference || null;
       this.OrderDetailQTY = obj && obj.OrderDetailQTY || null;
       this.OrderDetailQTYMeasuringUnit = obj && obj.OrderDetailQTYMeasuringUnit || null;
       this.OrderDetailItemPackingUnit = obj && obj.OrderDetailItemPackingUnit || null;
       this.OrderDetailItemPacking = obj && obj.OrderDetailItemPacking || null;
       this.OrderDetailItemPackOf = obj && obj.OrderDetailItemPackOf || null;
       this.OrderDetailItemPackedUnit = obj && obj.OrderDetailItemPackedUnit || null;
       this.OrderDetailItemMeasuringUnit = obj && obj.OrderDetailItemMeasuringUnit || null;
       this.OrderDetailFormSize = obj && obj.OrderDetailFormSize || null;
       this.OrderDetailQuality = obj && obj.OrderDetailQuality || null;
       this.OrderDetailUnitCost = obj && obj.OrderDetailUnitCost || null;
       this.OrderDetailTotalAmount = obj && obj.OrderDetailTotalAmount || null;
       this.OrderDetailShippingCost = obj && obj.OrderDetailShippingCost || null;
       this.OrderDetailShippingEstimatedMinutes = obj && obj.OrderDetailShippingEstimatedMinutes || null;
       this.OrderDetailNetAmount = obj && obj.OrderDetailNetAmount || null;
       this.OrderDetailReviewRating = obj && obj.OrderDetailReviewRating || null;
       this.OrderDetailRaviewComments = obj && obj.OrderDetailRaviewComments || null;
       this.OrderDetailReviewAsAnonymous = obj && obj.OrderDetailReviewAsAnonymous || false;
       this.OrderDetailAddBy = obj && obj.OrderDetailAddBy || null;
       this.OrderDetailAddTime = obj && obj.OrderDetailAddTime && new Date(obj.OrderDetailAddTime) || null;
       this.OrderDetailEditBy = obj && obj.OrderDetailEditBy || null;
       this.OrderDetailEditTime = obj && obj.OrderDetailEditTime && new Date(obj.OrderDetailEditTime) || null;

       this.Order = obj && obj.Order && Order.bodyToObject(obj.Order) || null;
       this.Item = obj && obj.Item && Item.bodyToObject(obj.Item) || null;

}

    getKeyFieldName():string{
        return "OrderDetailId";
    }


    public static bodyToObjectArray(body){
        var list:OrderDetail[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var orderdetail = OrderDetail.bodyToObject(body[i]);
            list.push(orderdetail);
        }
        return list;
    }

    public static bodyToObject(res){
        return new OrderDetail(res);
    }
    
    
    public getSTFields():STField[]{
        return [
             new STField("OrderDetailOrderId", "OrderDetailOrderId", true),
             new STField("OrderDetailQTY", "OrderDetailQTY", true),
             new STField("OrderDetailUnitCost", "OrderDetailUnitCost", true),
             new STField("OrderDetailTotalAmount", "OrderDetailTotalAmount", true),
             new STField("OrderDetailShippingCost", "OrderDetailShippingCost", true),
             new STField("OrderDetailShippingEstimatedMinutes", "OrderDetailShippingEstimatedMinutes", true),
             new STField("OrderDetailNetAmount", "OrderDetailNetAmount", true),

        ]
    }    

}

