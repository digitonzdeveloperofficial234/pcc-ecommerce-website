import {BaseModel} from './BaseModel';
import { STField } from '../utility/STField';

export class SystemToken extends BaseModel{

   public SystemTokenId:number;
   public SystemTokenToken:string;
   public SystemTokenCreatedOn:Date;
   public SystemTokenExpiry:Date;
   public SystemTokenSystemUserId:number;

constructor(obj?: any){
        super(obj);
        this.initialize(obj);
    }

    initialize(obj){
       this.SystemTokenId = obj && obj.SystemTokenId || null;
       this.SystemTokenToken = obj && obj.SystemTokenToken || null;
       this.SystemTokenCreatedOn = obj && obj.SystemTokenCreatedOn && new Date(obj.SystemTokenCreatedOn) || null;
       this.SystemTokenExpiry = obj && obj.SystemTokenExpiry && new Date(obj.SystemTokenExpiry) || null;
       this.SystemTokenSystemUserId = obj && obj.SystemTokenSystemUserId || null;
}

    getKeyFieldName():string{
        return "SystemTokenId";
    }


    public static bodyToObjectArray(body){
        var list:SystemToken[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var systemtoken = SystemToken.bodyToObject(body[i]);
            list.push(systemtoken);
        }
        return list;
    }

    public static bodyToObject(res){
        return new SystemToken(res);
    }
    
    
    public getSTFields():STField[]{
        return [
             new STField("SystemTokenSystemUserId", "SystemTokenSystemUserId", true),

        ]
    }    

}

