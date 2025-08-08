import {BaseModel} from './BaseModel';
import { STField } from '../utility/STField';

export class SystemSetting extends BaseModel{

   public SystemSettingId:number;
   public SystemSettingBusinessEntityId:number;
   public SystemSettingSystemSettingGroupId:number;
   public SystemSettingName:string;
   public SystemSettingDescription:string;
   public SystemSettingAccessLevel:string;
   public SystemSettingDefaultValue:string;
   public SystemSettingValueType:string;
   public SystemSettingRangeFrom:string;
   public SystemSettingRangeTo:string;
   public SystemSettingAddBy:number;
   public SystemSettingAddTime:Date;
   public SystemSettingEditBy:number;
   public SystemSettingEditTime:Date;

constructor(obj?: any){
        super(obj);
        this.initialize(obj);
    }

    initialize(obj){
       this.SystemSettingId = obj && obj.SystemSettingId || null;
       this.SystemSettingBusinessEntityId = obj && obj.SystemSettingBusinessEntityId || null;
       this.SystemSettingSystemSettingGroupId = obj && obj.SystemSettingSystemSettingGroupId || null;
       this.SystemSettingName = obj && obj.SystemSettingName || null;
       this.SystemSettingDescription = obj && obj.SystemSettingDescription || null;
       this.SystemSettingAccessLevel = obj && obj.SystemSettingAccessLevel || null;
       this.SystemSettingDefaultValue = obj && obj.SystemSettingDefaultValue || null;
       this.SystemSettingValueType = obj && obj.SystemSettingValueType || null;
       this.SystemSettingRangeFrom = obj && obj.SystemSettingRangeFrom || null;
       this.SystemSettingRangeTo = obj && obj.SystemSettingRangeTo || null;
       this.SystemSettingAddBy = obj && obj.SystemSettingAddBy || null;
       this.SystemSettingAddTime = obj && obj.SystemSettingAddTime && new Date(obj.SystemSettingAddTime) || null;
       this.SystemSettingEditBy = obj && obj.SystemSettingEditBy || null;
       this.SystemSettingEditTime = obj && obj.SystemSettingEditTime && new Date(obj.SystemSettingEditTime) || null;
}

    getKeyFieldName():string{
        return "SystemSettingId";
    }


    public static bodyToObjectArray(body){
        var list:SystemSetting[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var systemsetting = SystemSetting.bodyToObject(body[i]);
            list.push(systemsetting);
        }
        return list;
    }

    public static bodyToObject(res){
        return new SystemSetting(res);
    }
    
    
    public getSTFields():STField[]{
        return [
             new STField("SystemSettingBusinessEntityId", "SystemSettingBusinessEntityId", true),
             new STField("SystemSettingSystemSettingGroupId", "SystemSettingSystemSettingGroupId", true),
             new STField("SystemSettingName", "SystemSettingName", true),

        ]
    }    

}

