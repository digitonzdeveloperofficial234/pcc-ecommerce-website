import {BaseModel} from './BaseModel';
import { STField } from '../utility/STField';

export class BusinessEntityType extends BaseModel{

   public BusinessEntityTypeId:number;
   public BusinessEntityTypeCode:string;
   public BusinessEntityTypeName:string;
   public BusinessEntityTypeNameMap:string;
   public BusinessEntityTypeAddBy:number;
   public BusinessEntityTypeAddTime:Date;
   public BusinessEntityTypeEditBy:number;
   public BusinessEntityTypeEditTime:Date;

constructor(obj?: any){
        super(obj);
        this.initialize(obj);
    }

    initialize(obj){
       this.BusinessEntityTypeId = obj && obj.BusinessEntityTypeId || null;
       this.BusinessEntityTypeCode = obj && obj.BusinessEntityTypeCode || null;
       this.BusinessEntityTypeName = obj && obj.BusinessEntityTypeName || null;
       this.BusinessEntityTypeNameMap = obj && obj.BusinessEntityTypeNameMap || null;
       this.BusinessEntityTypeAddBy = obj && obj.BusinessEntityTypeAddBy || null;
       this.BusinessEntityTypeAddTime = obj && obj.BusinessEntityTypeAddTime && new Date(obj.BusinessEntityTypeAddTime) || null;
       this.BusinessEntityTypeEditBy = obj && obj.BusinessEntityTypeEditBy || null;
       this.BusinessEntityTypeEditTime = obj && obj.BusinessEntityTypeEditTime && new Date(obj.BusinessEntityTypeEditTime) || null;
}

    getKeyFieldName():string{
        return "BusinessEntityTypeId";
    }


    public static bodyToObjectArray(body){
        var list:BusinessEntityType[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var businessentitytype = BusinessEntityType.bodyToObject(body[i]);
            list.push(businessentitytype);
        }
        return list;
    }

    public static bodyToObject(res){
        return new BusinessEntityType(res);
    }
    
    
    public getSTFields():STField[]{
        return [
             new STField("BusinessEntityTypeName", "BusinessEntityTypeName", true),

        ]
    }    

}

