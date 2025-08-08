import {BaseModel} from './BaseModel';
import { STField } from '../utility/STField';

export class SystemRoleDetail extends BaseModel{

   public SystemRoleDetailId:number;
   public SystemRoleDetailSystemRoleId:number;
   public SystemRoleDetailSystemAccessFeatureId:number;
   public SystemRoleDetailAccessLevel:string;
   public SystemRoleDetailLocationLevel:number;
   public SystemRoleDetailAddBy:number;
   public SystemRoleDetailAddTime:Date;
   public SystemRoleDetailEditBy:number;
   public SystemRoleDetailEditTime:Date;

constructor(obj?: any){
        super(obj);
        this.initialize(obj);
    }

    initialize(obj){
       this.SystemRoleDetailId = obj && obj.SystemRoleDetailId || null;
       this.SystemRoleDetailSystemRoleId = obj && obj.SystemRoleDetailSystemRoleId || null;
       this.SystemRoleDetailSystemAccessFeatureId = obj && obj.SystemRoleDetailSystemAccessFeatureId || null;
       this.SystemRoleDetailAccessLevel = obj && obj.SystemRoleDetailAccessLevel || null;
       this.SystemRoleDetailLocationLevel = obj && obj.SystemRoleDetailLocationLevel || null;
       this.SystemRoleDetailAddBy = obj && obj.SystemRoleDetailAddBy || null;
       this.SystemRoleDetailAddTime = obj && obj.SystemRoleDetailAddTime && new Date(obj.SystemRoleDetailAddTime) || null;
       this.SystemRoleDetailEditBy = obj && obj.SystemRoleDetailEditBy || null;
       this.SystemRoleDetailEditTime = obj && obj.SystemRoleDetailEditTime && new Date(obj.SystemRoleDetailEditTime) || null;
}

    getKeyFieldName():string{
        return "SystemRoleDetailId";
    }


    public static bodyToObjectArray(body){
        var list:SystemRoleDetail[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var systemroledetail = SystemRoleDetail.bodyToObject(body[i]);
            list.push(systemroledetail);
        }
        return list;
    }

    public static bodyToObject(res){
        return new SystemRoleDetail(res);
    }
    
    
    public getSTFields():STField[]{
        return [
             new STField("SystemRoleDetailSystemRoleId", "SystemRoleDetailSystemRoleId", true),
             new STField("SystemRoleDetailSystemAccessFeatureId", "SystemRoleDetailSystemAccessFeatureId", true),

        ]
    }    

}

