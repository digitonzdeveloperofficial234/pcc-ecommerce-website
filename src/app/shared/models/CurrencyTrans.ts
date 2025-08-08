import {BaseModel} from './BaseModel';
import { STField } from '../utility/STField';

export class CurrencyTrans extends BaseModel{

   public CurrencyTransId:number;
   public CurrencyTransBaseCurrencyId:number;
   public CurrencyTransDateTime:Date;
   public CurrencyTransAddBy:number;
   public CurrencyTransAddTime:Date;
   public CurrencyTransEditBy:number;
   public CurrencyTransEditTime:Date;

constructor(obj?: any){
        super(obj);
        this.initialize(obj);
    }

    initialize(obj){
       this.CurrencyTransId = obj && obj.CurrencyTransId || null;
       this.CurrencyTransBaseCurrencyId = obj && obj.CurrencyTransBaseCurrencyId || null;
       this.CurrencyTransDateTime = obj && obj.CurrencyTransDateTime && new Date(obj.CurrencyTransDateTime) || null;
       this.CurrencyTransAddBy = obj && obj.CurrencyTransAddBy || null;
       this.CurrencyTransAddTime = obj && obj.CurrencyTransAddTime && new Date(obj.CurrencyTransAddTime) || null;
       this.CurrencyTransEditBy = obj && obj.CurrencyTransEditBy || null;
       this.CurrencyTransEditTime = obj && obj.CurrencyTransEditTime && new Date(obj.CurrencyTransEditTime) || null;
}

    getKeyFieldName():string{
        return "CurrencyTransId";
    }


    public static bodyToObjectArray(body){
        var list:CurrencyTrans[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var currencytrans = CurrencyTrans.bodyToObject(body[i]);
            list.push(currencytrans);
        }
        return list;
    }

    public static bodyToObject(res){
        return new CurrencyTrans(res);
    }
    
    
    public getSTFields():STField[]{
        return [
             new STField("CurrencyTransBaseCurrencyId", "CurrencyTransBaseCurrencyId", true),
             new STField("CurrencyTransDateTime", "CurrencyTransDateTime", true),

        ]
    }    

}

