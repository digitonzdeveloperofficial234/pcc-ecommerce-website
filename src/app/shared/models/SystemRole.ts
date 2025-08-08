import {BaseModel} from './BaseModel';
import { STField } from '../utility/STField';

export class SystemRole extends BaseModel{

   public SystemRoleId:number;
   public SystemRoleName:string;
   public SystemRoleIsActive:boolean;
   public SystemRoleAddBy:number;
   public SystemRoleAddTime:Date;
   public SystemRoleEditBy:number;
   public SystemRoleEditTime:Date;

constructor(obj?: any){
        super(obj);
        this.initialize(obj);
    }

    initialize(obj){
       this.SystemRoleId = obj && obj.SystemRoleId || null;
       this.SystemRoleName = obj && obj.SystemRoleName || null;
       this.SystemRoleIsActive = obj && obj.SystemRoleIsActive == 1 || false;
       this.SystemRoleAddBy = obj && obj.SystemRoleAddBy || null;
       this.SystemRoleAddTime = obj && obj.SystemRoleAddTime && new Date(obj.SystemRoleAddTime) || null;
       this.SystemRoleEditBy = obj && obj.SystemRoleEditBy || null;
       this.SystemRoleEditTime = obj && obj.SystemRoleEditTime && new Date(obj.SystemRoleEditTime) || null;
}

    getKeyFieldName():string{
        return "SystemRoleId";
    }


    public static bodyToObjectArray(body){
        var list:SystemRole[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var systemrole = SystemRole.bodyToObject(body[i]);
            list.push(systemrole);
        }
        return list;
    }

    public static bodyToObject(res){
        return new SystemRole(res);
    }
    
    
    public getSTFields():STField[]{
        return [

        ]
    }    

}

