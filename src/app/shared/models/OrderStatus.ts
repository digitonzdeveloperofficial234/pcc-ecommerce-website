import {BaseModel} from './BaseModel';
import { STField } from '../utility/STField';

export class OrderStatus extends BaseModel{

   public OrderStatusId:number;
   public OrderStatusCode:string;
   public OrderStatusName:string;
   public OrderStatusMapName:string;
   public OrderStatusImageName:string;
   public OrderStatusParentId:number;
   public OrderStatusAddBy:number;
   public OrderStatusAddTime:Date;
   public OrderStatusEditBy:number;
   public OrderStatusEditTime:Date;

constructor(obj?: any){
        super(obj);
        this.initialize(obj);
    }

    initialize(obj){
       this.OrderStatusId = obj && obj.OrderStatusId || null;
       this.OrderStatusCode = obj && obj.OrderStatusCode || null;
       this.OrderStatusName = obj && obj.OrderStatusName || null;
       this.OrderStatusMapName = obj && obj.OrderStatusMapName || null;
       this.OrderStatusImageName = obj && obj.OrderStatusImageName || null;
       this.OrderStatusParentId = obj && obj.OrderStatusParentId || null;
       this.OrderStatusAddBy = obj && obj.OrderStatusAddBy || null;
       this.OrderStatusAddTime = obj && obj.OrderStatusAddTime && new Date(obj.OrderStatusAddTime) || null;
       this.OrderStatusEditBy = obj && obj.OrderStatusEditBy || null;
       this.OrderStatusEditTime = obj && obj.OrderStatusEditTime && new Date(obj.OrderStatusEditTime) || null;
}

    getKeyFieldName():string{
        return "OrderStatusId";
    }


    public static bodyToObjectArray(body){
        var list:OrderStatus[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var orderstatus = OrderStatus.bodyToObject(body[i]);
            list.push(orderstatus);
        }
        return list;
    }

    public static bodyToObject(res){
        return new OrderStatus(res);
    }
    
    
    public getSTFields():STField[]{
        return [
             new STField("OrderStatusName", "OrderStatusName", true),

        ]
    }    

}

