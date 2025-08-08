import {BaseModel} from './BaseModel';
import { STField } from '../utility/STField';

export class ItemType extends BaseModel{

   public ItemTypeId:number;
   public ItemTypeName:string;
   public ItemTypeAddBy:number;
   public ItemTypeAddTime:Date;
   public ItemTypeEditBy:number;
   public ItemTypeEditTime:Date;

constructor(obj?: any){
        super(obj);
        this.initialize(obj);
    }

    initialize(obj){
       this.ItemTypeId = obj && obj.ItemTypeId || null;
       this.ItemTypeName = obj && obj.ItemTypeName || null;
       this.ItemTypeAddBy = obj && obj.ItemTypeAddBy || null;
       this.ItemTypeAddTime = obj && obj.ItemTypeAddTime && new Date(obj.ItemTypeAddTime) || null;
       this.ItemTypeEditBy = obj && obj.ItemTypeEditBy || null;
       this.ItemTypeEditTime = obj && obj.ItemTypeEditTime && new Date(obj.ItemTypeEditTime) || null;
}

    getKeyFieldName():string{
        return "ItemTypeId";
    }


    public static bodyToObjectArray(body){
        var list:ItemType[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var itemtype = ItemType.bodyToObject(body[i]);
            list.push(itemtype);
        }
        return list;
    }

    public static bodyToObject(res){
        return new ItemType(res);
    }
    
    
    public getSTFields():STField[]{
        return [
             new STField("ItemTypeName", "ItemTypeName", true),

        ]
    }    

}

