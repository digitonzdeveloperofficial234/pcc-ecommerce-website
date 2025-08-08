import {BaseModel} from './BaseModel';
import { STField } from '../utility/STField';
import { Item } from './Item';

export class CartDetail extends BaseModel{

   public CartDetailId:number;
   public CartDetailCartId:number;
   public CartDetailSerialNo:number;
   public CartDetailItemId:number;
   public CartDetailItemCode:string;
   public CartDetailItemParticulars:string;
   public CartDetailNarration:string;
   public CartDetailBrandId:number;
   public CartDetailBrandCode:string;
   public CartDetailBrandName:string;
   public CartDetailManufacturerId:number;
   public CartDetailManufacturerCode:string;
   public CartDetailManufacturerName:string;
   public CartDetailReference:string;
   public CartDetailQTY:number;
   public CartDetailQTYMeasuringUnit:number;
   public CartDetailItemPackingUnit:string;
   public CartDetailItemPacking:number;
   public CartDetailItemPackOf:number;
   public CartDetailItemPackedUnit:string;
   public CartDetailItemMeasuringUnit:string;
   public CartDetailFormSize:string;
   public CartDetailQuality:string;
   public CartDetailUnitCost:number;
   public CartDetailTotalAmount:number;
   public CartDetailShippingCost:number;
   public CartDetailShippingEstimatedMinutes:number;
   public CartDetailNetAmount:number;
   public CartDetailAddBy:number;
   public CartDetailAddTime:Date;
   public CartDetailEditBy:number;
   public CartDetailEditTime:Date;

   public Item: Item;

constructor(obj?: any){
        super(obj);
        this.initialize(obj);
    }

    initialize(obj){
       this.CartDetailId = obj && obj.CartDetailId || null;
       this.CartDetailCartId = obj && obj.CartDetailCartId || null;
       this.CartDetailSerialNo = obj && obj.CartDetailSerialNo || null;
       this.CartDetailItemId = obj && obj.CartDetailItemId || null;
       this.CartDetailItemCode = obj && obj.CartDetailItemCode || null;
       this.CartDetailItemParticulars = obj && obj.CartDetailItemParticulars || null;
       this.CartDetailNarration = obj && obj.CartDetailNarration || null;
       this.CartDetailBrandId = obj && obj.CartDetailBrandId || null;
       this.CartDetailBrandCode = obj && obj.CartDetailBrandCode || null;
       this.CartDetailBrandName = obj && obj.CartDetailBrandName || null;
       this.CartDetailManufacturerId = obj && obj.CartDetailManufacturerId || null;
       this.CartDetailManufacturerCode = obj && obj.CartDetailManufacturerCode || null;
       this.CartDetailManufacturerName = obj && obj.CartDetailManufacturerName || null;
       this.CartDetailReference = obj && obj.CartDetailReference || null;
       this.CartDetailQTY = obj && obj.CartDetailQTY || null;
       this.CartDetailQTYMeasuringUnit = obj && obj.CartDetailQTYMeasuringUnit || null;
       this.CartDetailItemPackingUnit = obj && obj.CartDetailItemPackingUnit || null;
       this.CartDetailItemPacking = obj && obj.CartDetailItemPacking || null;
       this.CartDetailItemPackOf = obj && obj.CartDetailItemPackOf || null;
       this.CartDetailItemPackedUnit = obj && obj.CartDetailItemPackedUnit || null;
       this.CartDetailItemMeasuringUnit = obj && obj.CartDetailItemMeasuringUnit || null;
       this.CartDetailFormSize = obj && obj.CartDetailFormSize || null;
       this.CartDetailQuality = obj && obj.CartDetailQuality || null;
       this.CartDetailUnitCost = obj && obj.CartDetailUnitCost || null;
       this.CartDetailTotalAmount = obj && obj.CartDetailTotalAmount || null;
       this.CartDetailShippingCost = obj && obj.CartDetailShippingCost || null;
       this.CartDetailShippingEstimatedMinutes = obj && obj.CartDetailShippingEstimatedMinutes || null;
       this.CartDetailNetAmount = obj && obj.CartDetailNetAmount || null;
       this.CartDetailAddBy = obj && obj.CartDetailAddBy || null;
       this.CartDetailAddTime = obj && obj.CartDetailAddTime && new Date(obj.CartDetailAddTime) || null;
       this.CartDetailEditBy = obj && obj.CartDetailEditBy || null;
       this.CartDetailEditTime = obj && obj.CartDetailEditTime && new Date(obj.CartDetailEditTime) || null;

       this.Item = obj && obj.Item && Item.bodyToObject(obj.Item) || null;
}

    getKeyFieldName():string{
        return "CartDetailId";
    }


    public static bodyToObjectArray(body){
        var list:CartDetail[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var cartdetail = CartDetail.bodyToObject(body[i]);
            list.push(cartdetail);
        }
        return list;
    }

    public static bodyToObject(res){
        return new CartDetail(res);
    }
    
    
    public getSTFields():STField[]{
        return [
             new STField("CartDetailCartId", "CartDetailCartId", true),
             new STField("CartDetailQTY", "CartDetailQTY", true),
             new STField("CartDetailUnitCost", "CartDetailUnitCost", true),
             new STField("CartDetailTotalAmount", "CartDetailTotalAmount", true),
             new STField("CartDetailShippingCost", "CartDetailShippingCost", true),
             new STField("CartDetailShippingEstimatedMinutes", "CartDetailShippingEstimatedMinutes", true),
             new STField("CartDetailNetAmount", "CartDetailNetAmount", true),

        ]
    }    

}

