import {BaseModel} from './BaseModel';
import { SystemRoleDetail } from './SystemRoleDetail';

export class SystemAccessFeature extends BaseModel{
    public SystemAccessFeatureId: number;
    public SystemAccessFeatureCode:string;
    public SystemAccessFeatureSoftwareAppId:number;
    public SystemAccessFeatureName:string;
    public SystemAccessFeatureAvailableAccessLevel:string;
    public SystemAccessFeatureAvailableLocationLevels:string;
    public SystemAccessFeatureIsActive: boolean;
    public SystemAccessFeatureAddBy : number;
    public SystemAccessFeatureAddTime : Date;
    public SystemAccessFeatureEditBy : number;
    public SystemAccessFeatureEditTime : Date;

    public SystemRoleDetail : SystemRoleDetail;
    public SystemRoleDetailAccessLevel:string;
    public SystemRoleDetailLocationLevel:number;

    public SystemRoleDetailAccessLevelArray:number[];
    //public SystemRoleDetailLocationLevelArray:number[];

    
    constructor(obj?: any){
        super(obj);
        this.initialize(obj);        
    }
    initialize(obj?:any){
        this.SystemAccessFeatureId = obj && obj.SystemAccessFeatureId || null;
        this.SystemAccessFeatureCode = obj && obj.SystemAccessFeatureCode || null;
        this.SystemAccessFeatureSoftwareAppId = obj && obj.SystemAccessFeatureSoftwareAppId || null;
        this.SystemAccessFeatureName = obj && obj.SystemAccessFeatureName || null;
        this.SystemAccessFeatureAvailableAccessLevel = obj && obj.SystemAccessFeatureAvailableAccessLevel || null;
        this.SystemAccessFeatureAvailableLocationLevels = obj && obj.SystemAccessFeatureAvailableLocationLevels || null;
        this.SystemAccessFeatureIsActive = obj && obj.SystemAccessFeatureIsActive || null;
        this.SystemAccessFeatureAddBy = obj && obj.SystemAccessFeatureAddBy || null;
        this.SystemAccessFeatureAddTime = obj && obj.SystemAccessFeatureAddTime || null;
        this.SystemAccessFeatureEditBy = obj && obj.SystemAccessFeatureEditBy || null;
        this.SystemAccessFeatureEditTime = obj && obj.SystemAccessFeatureEditTime || null;        

        this.SystemRoleDetail = obj && (obj.SystemRoleDetail ? SystemRoleDetail.bodyToObject(obj.SystemRoleDetail) : null) || null;
        this.SystemRoleDetailAccessLevel = obj && obj.SystemRoleDetailAccessLevel || null;        
        this.SystemRoleDetailLocationLevel = obj && obj.SystemRoleDetailLocationLevel || null;

        this.SystemRoleDetailAccessLevelArray = this.SystemRoleDetailAccessLevel && this.SystemRoleDetailAccessLevel.split(",").map(x => parseInt(x)) || [];
        // if(this.SystemRoleDetailLocationLevel){
        //     console.log(this.SystemRoleDetailLocationLevel);
        //     console.log(this.SystemRoleDetailLocationLevel.split(","));
        //     console.log(this.SystemRoleDetailLocationLevel.split(",").map(x => parseInt(x)));
        // }
        //this.SystemRoleDetailLocationLevelArray = this.SystemRoleDetailLocationLevel && this.SystemRoleDetailLocationLevel.split(",").map(x => parseInt(x)) || [];

    }

    getKeyFieldName():string{
        return "SystemAccessFeatureId";
    }

    public static bodyToObjectArray(body)
    {
        var systemAccessFeatureList:SystemAccessFeature[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var systemAccessFeature = new SystemAccessFeature(body[i]);
            systemAccessFeatureList.push(systemAccessFeature);
        }
        return systemAccessFeatureList;
    }
}