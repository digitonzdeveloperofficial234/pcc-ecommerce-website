import {BaseModel} from './BaseModel';
import { STField } from '../utility/STField';

export class ItemCostPrice extends BaseModel{

   public ItemCostPriceId:number;
   public ItemCostPriceItemId:number;
   public ItemCostPriceBusinessEntityId:number;
   public ItemCostPriceLocationId:number;
   public ItemCostPriceFrom:Date;
   public ItemCostPriceTo:Date;
   public ItemCostPrice:number;
   public ItemCostPriceAddBy:number;
   public ItemCostPriceAddTime:Date;
   public ItemCostPriceEditBy:number;
   public ItemCostPriceEditTime:Date;

constructor(obj?: any){
        super(obj);
        this.initialize(obj);
    }

    initialize(obj){
       this.ItemCostPriceId = obj && obj.ItemCostPriceId || null;
       this.ItemCostPriceItemId = obj && obj.ItemCostPriceItemId || null;
       this.ItemCostPriceBusinessEntityId = obj && obj.ItemCostPriceBusinessEntityId || null;
       this.ItemCostPriceLocationId = obj && obj.ItemCostPriceLocationId || null;
       this.ItemCostPriceFrom = obj && obj.ItemCostPriceFrom && new Date(obj.ItemCostPriceFrom) || null;
       this.ItemCostPriceTo = obj && obj.ItemCostPriceTo && new Date(obj.ItemCostPriceTo) || null;
       this.ItemCostPrice = obj && obj.ItemCostPrice || null;
       this.ItemCostPriceAddBy = obj && obj.ItemCostPriceAddBy || null;
       this.ItemCostPriceAddTime = obj && obj.ItemCostPriceAddTime && new Date(obj.ItemCostPriceAddTime) || null;
       this.ItemCostPriceEditBy = obj && obj.ItemCostPriceEditBy || null;
       this.ItemCostPriceEditTime = obj && obj.ItemCostPriceEditTime && new Date(obj.ItemCostPriceEditTime) || null;
}

    getKeyFieldName():string{
        return "ItemCostPriceId";
    }


    public static bodyToObjectArray(body){
        var list:ItemCostPrice[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var itemcostprice = ItemCostPrice.bodyToObject(body[i]);
            list.push(itemcostprice);
        }
        return list;
    }

    public static bodyToObject(res){
        return new ItemCostPrice(res);
    }
    
    
    public getSTFields():STField[]{
        return [
             new STField("ItemCostPriceItemId", "ItemCostPriceItemId", true),
             new STField("ItemCostPriceBusinessEntityId", "ItemCostPriceBusinessEntityId", true),

        ]
    }    

}

