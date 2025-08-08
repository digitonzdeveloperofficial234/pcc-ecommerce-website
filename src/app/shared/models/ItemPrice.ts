import {BaseModel} from './BaseModel';
import { STField } from '../utility/STField';

export class ItemPrice extends BaseModel{

   public ItemPriceId:number;
   public ItemPriceItemId:number;
   public ItemPriceBusinessEntityId:number;
   public ItemPriceLocationId:number;
   public ItemPriceFrom:Date;
   public ItemPriceTo:Date;
   public ItemPriceCost:number;
   public ItemPriceSale:number;
   public ItemPriceProfitMargin:number;
   public ItemPriceAddBy:number;
   public ItemPriceAddTime:Date;
   public ItemPriceEditBy:number;
   public ItemPriceEditTime:Date;

constructor(obj?: any){
        super(obj);
        this.initialize(obj);
    }

    initialize(obj){
       this.ItemPriceId = obj && obj.ItemPriceId || null;
       this.ItemPriceItemId = obj && obj.ItemPriceItemId || null;
       this.ItemPriceBusinessEntityId = obj && obj.ItemPriceBusinessEntityId || null;
       this.ItemPriceLocationId = obj && obj.ItemPriceLocationId || null;
       this.ItemPriceFrom = obj && obj.ItemPriceFrom && new Date(obj.ItemPriceFrom) || null;
       this.ItemPriceTo = obj && obj.ItemPriceTo && new Date(obj.ItemPriceTo) || null;
       this.ItemPriceCost = obj && obj.ItemPriceCost || null;
       this.ItemPriceSale = obj && obj.ItemPriceSale || null;
       this.ItemPriceProfitMargin = obj && obj.ItemPriceProfitMargin || null;
       this.ItemPriceAddBy = obj && obj.ItemPriceAddBy || null;
       this.ItemPriceAddTime = obj && obj.ItemPriceAddTime && new Date(obj.ItemPriceAddTime) || null;
       this.ItemPriceEditBy = obj && obj.ItemPriceEditBy || null;
       this.ItemPriceEditTime = obj && obj.ItemPriceEditTime && new Date(obj.ItemPriceEditTime) || null;
}

    getKeyFieldName():string{
        return "ItemPriceId";
    }


    public static bodyToObjectArray(body){
        var list:ItemPrice[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var itemprice = ItemPrice.bodyToObject(body[i]);
            list.push(itemprice);
        }
        return list;
    }

    public static bodyToObject(res){
        return new ItemPrice(res);
    }
    
    
    public getSTFields():STField[]{
        return [

        ]
    }    

}

