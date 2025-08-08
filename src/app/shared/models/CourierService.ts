import {BaseModel} from './BaseModel';
import { STField } from '../utility/STField';

export class CourierService extends BaseModel{

   public CourierServiceId:number;
   public CourierServiceCode:string;
   public CourierServiceName:string;
   public CourierServicePostalAddressId:number;
   public CourierServiceAddBy:number;
   public CourierServiceAddTime:Date;
   public CourierServiceEditBy:number;
   public CourierServiceEditTime:Date;

constructor(obj?: any){
        super(obj);
        this.initialize(obj);
    }

    initialize(obj){
       this.CourierServiceId = obj && obj.CourierServiceId || null;
       this.CourierServiceCode = obj && obj.CourierServiceCode || null;
       this.CourierServiceName = obj && obj.CourierServiceName || null;
       this.CourierServicePostalAddressId = obj && obj.CourierServicePostalAddressId || null;
       this.CourierServiceAddBy = obj && obj.CourierServiceAddBy || null;
       this.CourierServiceAddTime = obj && obj.CourierServiceAddTime && new Date(obj.CourierServiceAddTime) || null;
       this.CourierServiceEditBy = obj && obj.CourierServiceEditBy || null;
       this.CourierServiceEditTime = obj && obj.CourierServiceEditTime && new Date(obj.CourierServiceEditTime) || null;
}

    getKeyFieldName():string{
        return "CourierServiceId";
    }


    public static bodyToObjectArray(body){
        var list:CourierService[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var courierservice = CourierService.bodyToObject(body[i]);
            list.push(courierservice);
        }
        return list;
    }

    public static bodyToObject(res){
        return new CourierService(res);
    }
    
    
    public getSTFields():STField[]{
        return [
             new STField("CourierServiceName", "CourierServiceName", true),

        ]
    }    

}

