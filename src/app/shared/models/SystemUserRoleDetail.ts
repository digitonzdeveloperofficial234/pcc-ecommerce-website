import {BaseModel} from './BaseModel';
import { STField } from '../utility/STField';

export class SystemUserRoleDetail extends BaseModel{

   public SystemUserRoleDetailId:number;
   public SystemUserRoleDetailUserId:number;
   public SystemUserRoleDetailRoleId:number;
   public SystemUserRoleDetailAddBy:number;
   public SystemUserRoleDetailAddTime:Date;
   public SystemUserRoleDetailEditBy:number;
   public SystemUserRoleDetailEditTime:Date;

constructor(obj?: any){
        super(obj);
        this.initialize(obj);
    }

    initialize(obj){
       this.SystemUserRoleDetailId = obj && obj.SystemUserRoleDetailId || null;
       this.SystemUserRoleDetailUserId = obj && obj.SystemUserRoleDetailUserId || null;
       this.SystemUserRoleDetailRoleId = obj && obj.SystemUserRoleDetailRoleId || null;
       this.SystemUserRoleDetailAddBy = obj && obj.SystemUserRoleDetailAddBy || null;
       this.SystemUserRoleDetailAddTime = obj && obj.SystemUserRoleDetailAddTime && new Date(obj.SystemUserRoleDetailAddTime) || null;
       this.SystemUserRoleDetailEditBy = obj && obj.SystemUserRoleDetailEditBy || null;
       this.SystemUserRoleDetailEditTime = obj && obj.SystemUserRoleDetailEditTime && new Date(obj.SystemUserRoleDetailEditTime) || null;
}

    getKeyFieldName():string{
        return "SystemUserRoleDetailId";
    }


    public static bodyToObjectArray(body){
        var list:SystemUserRoleDetail[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var systemuserroledetail = SystemUserRoleDetail.bodyToObject(body[i]);
            list.push(systemuserroledetail);
        }
        return list;
    }

    public static bodyToObject(res){
        return new SystemUserRoleDetail(res);
    }
    
    
    public getSTFields():STField[]{
        return [
             new STField("SystemUserRoleDetailUserId", "SystemUserRoleDetailUserId", true),
             new STField("SystemUserRoleDetailRoleId", "SystemUserRoleDetailRoleId", true),

        ]
    }    

}

