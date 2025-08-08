import {BaseModel} from './BaseModel';
import { STField } from '../utility/STField';

export class CurrencyTransDetail extends BaseModel{

   public CurrencyTransDetailId:number;
   public CurrencyTransDetailCurrencyTransId:number;
   public CurrencyTransDetailToCurrencyId:number;
   public CurrencyTransDetailRate:number;
   public CurrencyTransDetailAddBy:number;
   public CurrencyTransDetailAddTime:Date;
   public CurrencyTransDetailEditBy:number;
   public CurrencyTransDetailEditTime:Date;

constructor(obj?: any){
        super(obj);
        this.initialize(obj);
    }

    initialize(obj){
       this.CurrencyTransDetailId = obj && obj.CurrencyTransDetailId || null;
       this.CurrencyTransDetailCurrencyTransId = obj && obj.CurrencyTransDetailCurrencyTransId || null;
       this.CurrencyTransDetailToCurrencyId = obj && obj.CurrencyTransDetailToCurrencyId || null;
       this.CurrencyTransDetailRate = obj && obj.CurrencyTransDetailRate || null;
       this.CurrencyTransDetailAddBy = obj && obj.CurrencyTransDetailAddBy || null;
       this.CurrencyTransDetailAddTime = obj && obj.CurrencyTransDetailAddTime && new Date(obj.CurrencyTransDetailAddTime) || null;
       this.CurrencyTransDetailEditBy = obj && obj.CurrencyTransDetailEditBy || null;
       this.CurrencyTransDetailEditTime = obj && obj.CurrencyTransDetailEditTime && new Date(obj.CurrencyTransDetailEditTime) || null;
}

    getKeyFieldName():string{
        return "CurrencyTransDetailId";
    }


    public static bodyToObjectArray(body){
        var list:CurrencyTransDetail[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var currencytransdetail = CurrencyTransDetail.bodyToObject(body[i]);
            list.push(currencytransdetail);
        }
        return list;
    }

    public static bodyToObject(res){
        return new CurrencyTransDetail(res);
    }
    
    
    public getSTFields():STField[]{
        return [
             new STField("CurrencyTransDetailCurrencyTransId", "CurrencyTransDetailCurrencyTransId", true),
             new STField("CurrencyTransDetailToCurrencyId", "CurrencyTransDetailToCurrencyId", true),
             new STField("CurrencyTransDetailRate", "CurrencyTransDetailRate", true),

        ]
    }    

}

