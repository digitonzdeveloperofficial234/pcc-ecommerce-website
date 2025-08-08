import {BaseModel} from './BaseModel';
import { STField } from '../utility/STField';

export class CustomerCompany extends BaseModel{

   public CustomerCompanyId:number;
   public CustomerCompanyCode:string;
   public CustomerCompanyName:string;
   public CustomerCompanyMapName:string;
   public CustomerCompanyTaxNo:string;
   public CustomerCompanyGSTNo:string;
   public CustomerCompanyVATNo:string;
   public CustomerCompanyURL:string;
   public CustomerCompanyAddress1:string;
   public CustomerCompanyAddress2:string;
   public CustomerCompanyCityId:number;
   public CustomerCompanyPOBoxNo:string;
   public CustomerCompanyContactNos:string;
   public CustomerCompanyAddBy:number;
   public CustomerCompanyAddTime:Date;
   public CustomerCompanyEditBy:number;
   public CustomerCompanyEditTime:Date;

constructor(obj?: any){
        super(obj);
        this.initialize(obj);
    }

    initialize(obj){
       this.CustomerCompanyId = obj && obj.CustomerCompanyId || null;
       this.CustomerCompanyCode = obj && obj.CustomerCompanyCode || null;
       this.CustomerCompanyName = obj && obj.CustomerCompanyName || null;
       this.CustomerCompanyMapName = obj && obj.CustomerCompanyMapName || null;
       this.CustomerCompanyTaxNo = obj && obj.CustomerCompanyTaxNo || null;
       this.CustomerCompanyGSTNo = obj && obj.CustomerCompanyGSTNo || null;
       this.CustomerCompanyVATNo = obj && obj.CustomerCompanyVATNo || null;
       this.CustomerCompanyURL = obj && obj.CustomerCompanyURL || null;
       this.CustomerCompanyAddress1 = obj && obj.CustomerCompanyAddress1 || null;
       this.CustomerCompanyAddress2 = obj && obj.CustomerCompanyAddress2 || null;
       this.CustomerCompanyCityId = obj && obj.CustomerCompanyCityId || null;
       this.CustomerCompanyPOBoxNo = obj && obj.CustomerCompanyPOBoxNo || null;
       this.CustomerCompanyContactNos = obj && obj.CustomerCompanyContactNos || null;
       this.CustomerCompanyAddBy = obj && obj.CustomerCompanyAddBy || null;
       this.CustomerCompanyAddTime = obj && obj.CustomerCompanyAddTime && new Date(obj.CustomerCompanyAddTime) || null;
       this.CustomerCompanyEditBy = obj && obj.CustomerCompanyEditBy || null;
       this.CustomerCompanyEditTime = obj && obj.CustomerCompanyEditTime && new Date(obj.CustomerCompanyEditTime) || null;
}

    getKeyFieldName():string{
        return "CustomerCompanyId";
    }


    public static bodyToObjectArray(body){
        var list:CustomerCompany[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var customercompany = CustomerCompany.bodyToObject(body[i]);
            list.push(customercompany);
        }
        return list;
    }

    public static bodyToObject(res){
        return new CustomerCompany(res);
    }
    
    
    public getSTFields():STField[]{
        return [
             new STField("CustomerCompanyName", "CustomerCompanyName", true),

        ]
    }    

}

