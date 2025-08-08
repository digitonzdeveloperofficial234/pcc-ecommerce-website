import {BaseModel} from './BaseModel';

export class Location extends BaseModel{
    public LocationId: number;
    public LocationCode:string;
    public LocationCodeOld:string;    
    public LocationName:string;
    public LocationNameMap:string;
    
    public LocationParentId:number;
    public LocationLevel:number;
    public LocationIsTransHead : boolean;

    public LocationPaymentCode:string;
    public LocationFOBCode:string;
    public LocationCIFCode:string;
    public LocationAddress:string;
    public LocationCityName:string;
    
    public LocationIsActive: boolean;
    public LocationMapLink: string;

    
    public LocationOpeningBalance : number;
    public LocationCreditLimit : number;
    public LocationOpeningDate : Date;

    public LocationAddBy : number;
    public LocationAddTime : Date;
    public LocationEditBy : number;
    public LocationEditTime : Date;

    public CodeParticulars:string;


    public label:string;
    public value: number;
    public data:any;
    public icon:string;
    public expandedIcon:string;
    public collapsedIcon:string;
    public children:Location[];

    constructor(obj?: any){
        super(obj);
        this.initialize(obj);        
    }
    initialize(obj?:any){
        this.LocationId = obj && obj.LocationId || null;
        this.LocationCode = obj && obj.LocationCode || null;
        this.LocationCodeOld = obj && obj.LocationCodeOld || null;
        this.LocationName = obj && obj.LocationName || null;
        this.LocationNameMap = obj && obj.LocationNameMap || null;
        this.LocationParentId = obj && obj.LocationParentId || null;
        this.LocationLevel = obj && obj.LocationLevel || null;
        this.LocationIsTransHead = obj && obj.LocationIsTransHead == 1 || false;

        this.LocationPaymentCode = obj && obj.LocationPaymentCode || null;
        this.LocationFOBCode = obj && obj.LocationFOBCode || null;
        this.LocationCIFCode = obj && obj.LocationCIFCode || null;
        this.LocationAddress = obj && obj.LocationAddress || null;
        this.LocationCityName = obj && obj.LocationCityName || null;

        this.LocationOpeningBalance = obj && obj.LocationOpeningBalance || null;
        this.LocationCreditLimit = obj && obj.LocationCreditLimit || null;
        this.LocationOpeningDate = obj && obj.LocationOpeningDate && new Date(obj.LocationOpeningDate) || null;

        this.LocationIsActive = obj && obj.LocationIsActive == 1 || false;
        this.LocationMapLink = obj && obj.LocationMapLink || null;

        this.LocationAddBy = obj && obj.LocationAddBy || null;
        this.LocationAddTime = obj && obj.LocationAddTime || null;
        this.LocationEditBy = obj && obj.LocationEditBy || null;
        this.LocationEditTime = obj && obj.LocationEditTime || null;        

        if(this.LocationCode){
            this.CodeParticulars = this.LocationCode;
        }

        if(this.LocationName){
            this.CodeParticulars = this.CodeParticulars + " - " + this.LocationName;
        }

        this.label = this.LocationName;
        this.value = this.LocationId;
        //this.label = obj && obj.label || null;
        this.data = obj && obj.data || null;
        
        if(this.LocationLevel == 4){
            this.icon = "fa fa-file-image-o";
        }else{
            //this.icon = "fa fa-file-image-o";
        }
        this.expandedIcon = "fa fa-folder-open";
        this.collapsedIcon = "fa fa-folder";    
        this.children = obj && obj.children && Location.bodyToObjectArray(obj.children) || [];
        
    }

    getKeyFieldName():string{
        return "LocationId";
    }

    public static bodyToObjectArray(body)
    {
        var locationList:Location[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var location = Location.bodyToObject(body[i]);
            locationList.push(location);
        }
        return locationList;
    }

    public static bodyToObject(res){
        if(!res){
            return null;
        }
        return new Location(res);
    }    
    
}