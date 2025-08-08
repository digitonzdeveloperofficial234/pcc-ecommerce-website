import {BaseModel} from './BaseModel';
import { STField } from '../utility/STField';

export class WishList extends BaseModel{

   public WishListId:number;
   public WishListCustomerId:number;
   public WishListSerialNo:number;
   public WishListItemId:number;
   public WishListItemCode:string;
   public WishListItemParticulars:string;
   public WishListNarration:string;
   public WishListBrandId:number;
   public WishListBrandCode:string;
   public WishListBrandName:string;
   public WishListManufacturerId:number;
   public WishListManufacturerCode:string;
   public WishListManufacturerName:string;
   public WishListReference:string;
   public WishListQTY:number;
   public WishListQTYMeasuringUnit:number;
   public WishListItemPackingUnit:string;
   public WishListItemPacking:number;
   public WishListItemPackOf:number;
   public WishListItemPackedUnit:string;
   public WishListItemMeasuringUnit:string;
   public WishListFormSize:string;
   public WishListQuality:string;
   public WishListUnitCost:number;
   public WishListTotalAmount:number;
   public WishListAddBy:number;
   public WishListAddTime:Date;
   public WishListEditBy:number;
   public WishListEditTime:Date;

constructor(obj?: any){
        super(obj);
        this.initialize(obj);
    }

    initialize(obj){
       this.WishListId = obj && obj.WishListId || null;
       this.WishListCustomerId = obj && obj.WishListCustomerId || null;
       this.WishListSerialNo = obj && obj.WishListSerialNo || null;
       this.WishListItemId = obj && obj.WishListItemId || null;
       this.WishListItemCode = obj && obj.WishListItemCode || null;
       this.WishListItemParticulars = obj && obj.WishListItemParticulars || null;
       this.WishListNarration = obj && obj.WishListNarration || null;
       this.WishListBrandId = obj && obj.WishListBrandId || null;
       this.WishListBrandCode = obj && obj.WishListBrandCode || null;
       this.WishListBrandName = obj && obj.WishListBrandName || null;
       this.WishListManufacturerId = obj && obj.WishListManufacturerId || null;
       this.WishListManufacturerCode = obj && obj.WishListManufacturerCode || null;
       this.WishListManufacturerName = obj && obj.WishListManufacturerName || null;
       this.WishListReference = obj && obj.WishListReference || null;
       this.WishListQTY = obj && obj.WishListQTY || null;
       this.WishListQTYMeasuringUnit = obj && obj.WishListQTYMeasuringUnit || null;
       this.WishListItemPackingUnit = obj && obj.WishListItemPackingUnit || null;
       this.WishListItemPacking = obj && obj.WishListItemPacking || null;
       this.WishListItemPackOf = obj && obj.WishListItemPackOf || null;
       this.WishListItemPackedUnit = obj && obj.WishListItemPackedUnit || null;
       this.WishListItemMeasuringUnit = obj && obj.WishListItemMeasuringUnit || null;
       this.WishListFormSize = obj && obj.WishListFormSize || null;
       this.WishListQuality = obj && obj.WishListQuality || null;
       this.WishListUnitCost = obj && obj.WishListUnitCost || null;
       this.WishListTotalAmount = obj && obj.WishListTotalAmount || null;
       this.WishListAddBy = obj && obj.WishListAddBy || null;
       this.WishListAddTime = obj && obj.WishListAddTime && new Date(obj.WishListAddTime) || null;
       this.WishListEditBy = obj && obj.WishListEditBy || null;
       this.WishListEditTime = obj && obj.WishListEditTime && new Date(obj.WishListEditTime) || null;
}

    getKeyFieldName():string{
        return "WishListId";
    }


    public static bodyToObjectArray(body){
        var list:WishList[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var wishlist = WishList.bodyToObject(body[i]);
            list.push(wishlist);
        }
        return list;
    }

    public static bodyToObject(res){
        return new WishList(res);
    }
    
    
    public getSTFields():STField[]{
        return [
             new STField("WishListCustomerId", "WishListCustomerId", true),
             new STField("WishListQTY", "WishListQTY", true),
             new STField("WishListUnitCost", "WishListUnitCost", true),
             new STField("WishListTotalAmount", "WishListTotalAmount", true),

        ]
    }    

}

