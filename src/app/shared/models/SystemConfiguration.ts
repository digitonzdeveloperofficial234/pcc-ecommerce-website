import {BaseModel} from './BaseModel';
import { STField } from '../utility/STField';

export class SystemConfiguration extends BaseModel{

   public SystemConfigurationId:number;
   public SystemConfigurationSystemUserId:number;
   public SystemConfigurationStationId:number;
   public SystemConfigurationSystemSettingId:number;
   public SystemConfigurationValue:string;
   public SystemConfigurationAddBy:number;
   public SystemConfigurationAddTime:Date;
   public SystemConfigurationEditBy:number;
   public SystemConfigurationEditTime:Date;

constructor(obj?: any){
        super(obj);
        this.initialize(obj);
    }

    initialize(obj){
       this.SystemConfigurationId = obj && obj.SystemConfigurationId || null;
       this.SystemConfigurationSystemUserId = obj && obj.SystemConfigurationSystemUserId || null;
       this.SystemConfigurationStationId = obj && obj.SystemConfigurationStationId || null;
       this.SystemConfigurationSystemSettingId = obj && obj.SystemConfigurationSystemSettingId || null;
       this.SystemConfigurationValue = obj && obj.SystemConfigurationValue || null;
       this.SystemConfigurationAddBy = obj && obj.SystemConfigurationAddBy || null;
       this.SystemConfigurationAddTime = obj && obj.SystemConfigurationAddTime && new Date(obj.SystemConfigurationAddTime) || null;
       this.SystemConfigurationEditBy = obj && obj.SystemConfigurationEditBy || null;
       this.SystemConfigurationEditTime = obj && obj.SystemConfigurationEditTime && new Date(obj.SystemConfigurationEditTime) || null;
}

    getKeyFieldName():string{
        return "SystemConfigurationId";
    }


    public static bodyToObjectArray(body){
        var list:SystemConfiguration[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var systemconfiguration = SystemConfiguration.bodyToObject(body[i]);
            list.push(systemconfiguration);
        }
        return list;
    }

    public static bodyToObject(res){
        return new SystemConfiguration(res);
    }
    
    
    public getSTFields():STField[]{
        return [

        ]
    }    

}

