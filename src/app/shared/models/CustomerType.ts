import {BaseModel} from './BaseModel';
import { STField } from '../utility/STField';

export class CustomerType extends BaseModel{

   public CustomerTypeId:number;
   public CustomerTypeName:string;
   public CustomerTypeAddBy:number;
   public CustomerTypeAddTime:Date;
   public CustomerTypeEditBy:number;
   public CustomerTypeEditTime:Date;

constructor(obj?: any){
        super(obj);
        this.initialize(obj);
    }

    initialize(obj){
       this.CustomerTypeId = obj && obj.CustomerTypeId || null;
       this.CustomerTypeName = obj && obj.CustomerTypeName || null;
       this.CustomerTypeAddBy = obj && obj.CustomerTypeAddBy || null;
       this.CustomerTypeAddTime = obj && obj.CustomerTypeAddTime && new Date(obj.CustomerTypeAddTime) || null;
       this.CustomerTypeEditBy = obj && obj.CustomerTypeEditBy || null;
       this.CustomerTypeEditTime = obj && obj.CustomerTypeEditTime && new Date(obj.CustomerTypeEditTime) || null;
}

    getKeyFieldName():string{
        return "CustomerTypeId";
    }


    public static bodyToObjectArray(body){
        var list:CustomerType[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var customertype = CustomerType.bodyToObject(body[i]);
            list.push(customertype);
        }
        return list;
    }

    public static bodyToObject(res){
        return new CustomerType(res);
    }
    
    
    public getSTFields():STField[]{
        return [
             new STField("CustomerTypeName", "CustomerTypeName", true),

        ]
    }    

}

