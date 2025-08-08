import {BaseModel} from './BaseModel';
import { STField } from '../utility/STField';

export class Currency extends BaseModel{

   public CurrencyId:number;
   public CurrencyCode:string;
   public CurrencyName:string;
   public CurrencyFractionName:string;
   public CurrencySymbol:string;
   public CurrencyFractionNamePlural:string;
   public CurrencyNoOfDecimals:number;
   public CurrencyAddBy:number;
   public CurrencyAddTime:Date;
   public CurrencyEditBy:number;
   public CurrencyEditTime:Date;

constructor(obj?: any){
        super(obj);
        this.initialize(obj);
    }

    initialize(obj){
       this.CurrencyId = obj && obj.CurrencyId || null;
       this.CurrencyCode = obj && obj.CurrencyCode || null;
       this.CurrencyName = obj && obj.CurrencyName || null;
       this.CurrencyFractionName = obj && obj.CurrencyFractionName || null;
       this.CurrencySymbol = obj && obj.CurrencySymbol || null;
       this.CurrencyFractionNamePlural = obj && obj.CurrencyFractionNamePlural || null;
       this.CurrencyNoOfDecimals = obj && obj.CurrencyNoOfDecimals || null;
       this.CurrencyAddBy = obj && obj.CurrencyAddBy || null;
       this.CurrencyAddTime = obj && obj.CurrencyAddTime && new Date(obj.CurrencyAddTime) || null;
       this.CurrencyEditBy = obj && obj.CurrencyEditBy || null;
       this.CurrencyEditTime = obj && obj.CurrencyEditTime && new Date(obj.CurrencyEditTime) || null;
}

    getKeyFieldName():string{
        return "CurrencyId";
    }


    public static bodyToObjectArray(body){
        var list:Currency[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var currency = Currency.bodyToObject(body[i]);
            list.push(currency);
        }
        return list;
    }

    public static bodyToObject(res){
        return new Currency(res);
    }
    
    
    public getSTFields():STField[]{
        return [
             new STField("CurrencyName", "CurrencyName", true),
             new STField("CurrencyFractionName", "CurrencyFractionName", true),

        ]
    }    

}

