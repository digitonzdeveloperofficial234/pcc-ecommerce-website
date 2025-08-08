import {BaseModel} from './BaseModel';
import { STField } from '../utility/STField';

export class SystemUser extends BaseModel{

   public SystemUserId:number;
   public SystemUserEmployeeId:number;
   public SystemUserBusinessEntityId:number;
   public SystemUserLocationId:number;
   public SystemUserFirstName:string;
   public SystemUserMiddleName:string;
   public SystemUserLastName:string;
   public SystemUserName:string;
   public SystemUserLoginName:string;
   public SystemUserPassword:unknown;
   public SystemUserPictureId:number;
   public SystemUserSignatureImage:unknown;
   public SystemUserSignatureImageName:string;
   public SystemUserSignatureImageType:string;
   public SystemUserSignatureImageAddBy:number;
   public SystemUserSignatureImageAddTime:Date;
   public SystemUserDesignation:string;
   public SystemUserIsActive:boolean;
   public SystemUserFullNameMap:string;
   public SystemUserAddBy:number;
   public SystemUserAddTime:Date;
   public SystemUserEditBy:number;
   public SystemUserEditTime:Date;

constructor(obj?: any){
        super(obj);
        this.initialize(obj);
    }

    initialize(obj){
       this.SystemUserId = obj && obj.SystemUserId || null;
       this.SystemUserEmployeeId = obj && obj.SystemUserEmployeeId || null;
       this.SystemUserBusinessEntityId = obj && obj.SystemUserBusinessEntityId || null;
       this.SystemUserLocationId = obj && obj.SystemUserLocationId || null;
       this.SystemUserFirstName = obj && obj.SystemUserFirstName || null;
       this.SystemUserMiddleName = obj && obj.SystemUserMiddleName || null;
       this.SystemUserLastName = obj && obj.SystemUserLastName || null;
       this.SystemUserName = obj && obj.SystemUserName || null;
       this.SystemUserLoginName = obj && obj.SystemUserLoginName || null;
       this.SystemUserPassword = obj && obj.SystemUserPassword || null;
       this.SystemUserPictureId = obj && obj.SystemUserPictureId || null;
       this.SystemUserSignatureImage = obj && obj.SystemUserSignatureImage || null;
       this.SystemUserSignatureImageName = obj && obj.SystemUserSignatureImageName || null;
       this.SystemUserSignatureImageType = obj && obj.SystemUserSignatureImageType || null;
       this.SystemUserSignatureImageAddBy = obj && obj.SystemUserSignatureImageAddBy || null;
       this.SystemUserSignatureImageAddTime = obj && obj.SystemUserSignatureImageAddTime && new Date(obj.SystemUserSignatureImageAddTime) || null;
       this.SystemUserDesignation = obj && obj.SystemUserDesignation || null;
       this.SystemUserIsActive = obj && obj.SystemUserIsActive == 1 || false;
       this.SystemUserFullNameMap = obj && obj.SystemUserFullNameMap || null;
       this.SystemUserAddBy = obj && obj.SystemUserAddBy || null;
       this.SystemUserAddTime = obj && obj.SystemUserAddTime && new Date(obj.SystemUserAddTime) || null;
       this.SystemUserEditBy = obj && obj.SystemUserEditBy || null;
       this.SystemUserEditTime = obj && obj.SystemUserEditTime && new Date(obj.SystemUserEditTime) || null;
}

    getKeyFieldName():string{
        return "SystemUserId";
    }


    public static bodyToObjectArray(body){
        var list:SystemUser[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var systemuser = SystemUser.bodyToObject(body[i]);
            list.push(systemuser);
        }
        return list;
    }

    public static bodyToObject(res){
        return new SystemUser(res);
    }
    
    
    public getSTFields():STField[]{
        return [
             new STField("SystemUserBusinessEntityId", "SystemUserBusinessEntityId", true),
             new STField("SystemUserLoginName", "SystemUserLoginName", true),
             new STField("SystemUserIsActive", "SystemUserIsActive", true),

        ]
    }    

}

