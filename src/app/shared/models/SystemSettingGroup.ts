import {BaseModel} from './BaseModel';
import { STField } from '../utility/STField';

export class SystemSettingGroup extends BaseModel{

   public SystemSettingGroupId:number;
   public SystemSettingGroupName:string;
   public SystemSettingGroupDescription:string;
   public SystemSettingGroupSoftwareAppId:number;
   public SystemSettingGroupParentId:number;
   public SystemSettingGroupSortId:number;
   public SystemSettingGroupTabName:string;
   public SystemSettingGroupAddBy:number;
   public SystemSettingGroupAddTime:Date;
   public SystemSettingGroupEditBy:number;
   public SystemSettingGroupEditTime:Date;

constructor(obj?: any){
        super(obj);
        this.initialize(obj);
    }

    initialize(obj){
       this.SystemSettingGroupId = obj && obj.SystemSettingGroupId || null;
       this.SystemSettingGroupName = obj && obj.SystemSettingGroupName || null;
       this.SystemSettingGroupDescription = obj && obj.SystemSettingGroupDescription || null;
       this.SystemSettingGroupSoftwareAppId = obj && obj.SystemSettingGroupSoftwareAppId || null;
       this.SystemSettingGroupParentId = obj && obj.SystemSettingGroupParentId || null;
       this.SystemSettingGroupSortId = obj && obj.SystemSettingGroupSortId || null;
       this.SystemSettingGroupTabName = obj && obj.SystemSettingGroupTabName || null;
       this.SystemSettingGroupAddBy = obj && obj.SystemSettingGroupAddBy || null;
       this.SystemSettingGroupAddTime = obj && obj.SystemSettingGroupAddTime && new Date(obj.SystemSettingGroupAddTime) || null;
       this.SystemSettingGroupEditBy = obj && obj.SystemSettingGroupEditBy || null;
       this.SystemSettingGroupEditTime = obj && obj.SystemSettingGroupEditTime && new Date(obj.SystemSettingGroupEditTime) || null;
}

    getKeyFieldName():string{
        return "SystemSettingGroupId";
    }


    public static bodyToObjectArray(body){
        var list:SystemSettingGroup[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var systemsettinggroup = SystemSettingGroup.bodyToObject(body[i]);
            list.push(systemsettinggroup);
        }
        return list;
    }

    public static bodyToObject(res){
        return new SystemSettingGroup(res);
    }
    
    
    public getSTFields():STField[]{
        return [
             new STField("SystemSettingGroupName", "SystemSettingGroupName", true),
             new STField("SystemSettingGroupSoftwareAppId", "SystemSettingGroupSoftwareAppId", true),

        ]
    }    

}

