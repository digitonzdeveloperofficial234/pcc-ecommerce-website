import {BaseModel} from './BaseModel';
import { STField } from '../utility/STField';

export class VoucherType extends BaseModel{

   public VoucherTypeId:number;
   public VoucherTypeSoftwareAppId:number;
   public VoucherTypeCode:string;
   public VoucherTypeName:string;
   public VoucherTypeShortName:string;
   public VoucherTypeClass:string;
   public VoucherTypeIsDebitToCredit:boolean;
   public VoucherTypeAddBy:number;
   public VoucherTypeAddTime:Date;
   public VoucherTypeEditBy:number;
   public VoucherTypeEditTime:Date;

constructor(obj?: any){
        super(obj);
        this.initialize(obj);
    }

    initialize(obj){
       this.VoucherTypeId = obj && obj.VoucherTypeId || null;
       this.VoucherTypeSoftwareAppId = obj && obj.VoucherTypeSoftwareAppId || null;
       this.VoucherTypeCode = obj && obj.VoucherTypeCode || null;
       this.VoucherTypeName = obj && obj.VoucherTypeName || null;
       this.VoucherTypeShortName = obj && obj.VoucherTypeShortName || null;
       this.VoucherTypeClass = obj && obj.VoucherTypeClass || null;
       this.VoucherTypeIsDebitToCredit = obj && obj.VoucherTypeIsDebitToCredit == 1 || false;
       this.VoucherTypeAddBy = obj && obj.VoucherTypeAddBy || null;
       this.VoucherTypeAddTime = obj && obj.VoucherTypeAddTime && new Date(obj.VoucherTypeAddTime) || null;
       this.VoucherTypeEditBy = obj && obj.VoucherTypeEditBy || null;
       this.VoucherTypeEditTime = obj && obj.VoucherTypeEditTime && new Date(obj.VoucherTypeEditTime) || null;
}

    getKeyFieldName():string{
        return "VoucherTypeId";
    }


    public static bodyToObjectArray(body){
        var list:VoucherType[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var vouchertype = VoucherType.bodyToObject(body[i]);
            list.push(vouchertype);
        }
        return list;
    }

    public static bodyToObject(res){
        return new VoucherType(res);
    }
    
    
    public getSTFields():STField[]{
        return [
             new STField("VoucherTypeSoftwareAppId", "VoucherTypeSoftwareAppId", true),

        ]
    }    

}

